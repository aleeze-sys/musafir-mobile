import { dayTotals, fmtDuration } from '@/data/planner';
import { computePlan } from '@/features/trip/usePlan';

const INPUT_KEYS = [
    'city', 'startDate', 'days', 'startTime', 'hours', 'vehicle', 'mileage',
    'petrol', 'traffic', 'budget', 'food', 'roundTrip', 'homeCity',
];

// Turns the planning inputs into a trip object ready for Saved Trips.
// Pass { id } to rebuild an existing trip (edit) instead of making a new one.
export function buildTrip(params, { id: fixedId } = {}) {
    const plan = computePlan({ ...params, tripId: undefined });

    let km = 0;
    let mins = 0;
    Object.values(plan.itin).forEach((stops) => {
        const t = dayTotals(stops);
        km += t.km;
        mins += t.mins;
    });

    // The ids of the places actually used, so the trip can be edited later.
    const picked = Object.values(plan.itin)
        .flat()
        .map((stop) => stop.id)
        .join(',');

    const input = { picked };
    INPUT_KEYS.forEach((key) => {
        if (params[key] !== undefined) input[key] = String(params[key]);
    });

    const id =
        fixedId ??
        `trip-${[plan.cityKey, params.startDate, plan.days, picked, params.vehicle, Date.now()].join('-')}`.replace(
            /[^a-zA-Z0-9-]/g,
            ''
        );

    return {
        id,
        cityKey: plan.cityKey,
        city: String(params.city ?? 'Lahore'),
        dates: String(params.startDate ?? ''),
        days: plan.days,
        vehicle: String(params.vehicle ?? 'Car'),
        mileage: Number(params.mileage) || 12,
        spent: plan.total,
        budget: plan.budget,
        homeCity: plan.homeCity,
        itin: plan.itin,
        params: input,
        summary: { ...plan.summary, km: `${km.toFixed(1)} km`, drive: fmtDuration(mins) },
    };
}
