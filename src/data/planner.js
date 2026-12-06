import { PLACES } from './places';

// ---- time helpers -------------------------------------------------------
export function parseTime(text, fallback = 9 * 60) {
    const m = /(\d{1,2}):(\d{2})\s*(AM|PM)?/i.exec(text ?? '');
    if (!m) return fallback;
    let h = Number(m[1]);
    const min = Number(m[2]);
    const ap = m[3]?.toUpperCase();
    if (ap === 'PM' && h < 12) h += 12;
    if (ap === 'AM' && h === 12) h = 0;
    return h * 60 + min;
}
export const fmtTime = (mins) => {
    const h = Math.floor(mins / 60) % 24;
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};
export const fmtDuration = (mins) => {
    const h = Math.floor(mins / 60);
    const m = Math.round(mins % 60);
    return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${m} min`;
};

// ---- leg helpers (legs use display strings like "8.6 km" / "22 min") ----
export const legKm = (leg) => (leg ? parseFloat(leg.distance) || 0 : 0);
export const legMins = (leg) => (leg ? parseInt(leg.time, 10) || 0 : 0);

export function dayTotals(stops) {
    let km = 0;
    let mins = 0;
    stops.forEach((s) => {
        km += legKm(s.legFromPrev);
        mins += legMins(s.legFromPrev);
    });
    return { km, mins };
}

// ---- itinerary generator (used for new trips) ---------------------------
// Leg distances are placeholders until a routing API is connected.
function pseudoKm(a, b) {
    const seed = (a + b).split('').reduce((n, c) => n + c.charCodeAt(0), 0);
    return Math.round((1.2 + (seed % 90) / 10) * 10) / 10;
}

export function buildItinerary({ cityKey, pickedIds, days, startTime, mileage, petrol }) {
    const places = (PLACES[cityKey] ?? []).filter((p) => pickedIds.includes(p.id));
    const perDay = Math.max(1, Math.ceil(places.length / days));
    const start = parseTime(startTime);
    const itin = {};

    for (let d = 1; d <= days; d += 1) {
        const dayPlaces = places.slice((d - 1) * perDay, d * perDay);
        let t = start;
        itin[d] = dayPlaces.map((p, i) => {
            let leg;
            if (i > 0) {
                const km = pseudoKm(dayPlaces[i - 1].id, p.id);
                const mins = Math.round(km * 2.6) + 2;
                leg = {
                    distance: `${km} km`,
                    time: `${mins} min`,
                    fuel: Math.round((km / mileage) * petrol),
                };
                t += mins;
            }
            const from = t;
            const to = t + p.mins;
            t = to + 10;

            const close = /(\d{2}:\d{2})\s*–\s*(\d{2}:\d{2})/.exec(p.hours);
            const stop = {
                id: p.id,
                name: p.name,
                time: `${fmtTime(from)} – ${fmtTime(to)}`,
                fee: p.fee,
                est: p.est,
                legFromPrev: leg,
            };
            if (close && to > parseTime(close[2])) {
                stop.warning = `Clash: ends after ${close[2]} closing`;
            }
            return stop;
        });
    }
    return itin;
}

export function costSummary(itin, { foodPerDay, days }) {
    let fuel = 0;
    let fees = 0;
    Object.values(itin).forEach((stops) =>
        stops.forEach((s) => {
            fees += s.fee || 0;
            fuel += s.legFromPrev?.fuel || 0;
        })
    );
    const food = foodPerDay * days;
    return { fuel, fees, food, highway: 0, total: fuel + fees + food };
}
