import { dayTotals, fmtDuration } from '@/data/planner';
import { computePlan } from '@/features/trip/usePlan';

// Turns the planning params into a trip object ready for Saved Trips.
export function buildTrip(params) {
    const plan = computePlan({ ...params, tripId: undefined });

    let km = 0;
    let mins = 0;
    Object.values(plan.itin).forEach((stops) => {
        const t = dayTotals(stops);
        km += t.km;
        mins += t.mins;
    });

    const id = `trip-${[plan.cityKey, params.startDate, plan.days, params.picked, params.vehicle].join('-')}`
        .replace(/[^a-zA-Z0-9-]/g, '');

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
        summary: { ...plan.summary, km: `${km.toFixed(1)} km`, drive: fmtDuration(mins) },
    };
}
