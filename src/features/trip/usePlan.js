import { useMemo } from 'react';

import { ITINERARIES, PLACES } from '@/data';
import { buildItinerary, costSummary } from '@/data/planner';
import { useTrips } from '@/features/trip/TripsContext';

// Pure function (no hooks) so it can be used both by the itinerary screen
// and by the Generate button when it saves the trip.
export function computePlan(params, trips = []) {
    const saved = params.tripId ? trips.find((t) => t.id === params.tripId) : null;
    if (saved) {
        return {
            cityKey: saved.cityKey ?? saved.id,
            city: saved.city,
            title: `${saved.city} · ${saved.days} Days`,
            subtitle: `${saved.dates} · ${saved.vehicle} (${saved.mileage} km/L)`,
            days: saved.days,
            itin: saved.itin ?? ITINERARIES[saved.id] ?? {},
            homeCity: saved.homeCity,
            summary: saved.summary,
            total: saved.spent,
            budget: saved.budget,
            image: saved.image,
        };
    }

    const cityKey = String(params.city ?? 'Lahore').toLowerCase();
    const days = Number(params.days) || 1;
    const mileage = Number(params.mileage) || 12;
    const petrol = Number(params.petrol) || 346;
    const foodPerDay = Number(params.food) || 0;
    const pickedIds = String(params.picked ?? '').split(',').filter(Boolean);
    const itin = buildItinerary({
        cityKey,
        pickedIds: pickedIds.length ? pickedIds : (PLACES[cityKey] ?? []).map((place) => place.id),
        days,
        startTime: params.startTime,
        mileage,
        petrol,
    });
    const costs = costSummary(itin, { foodPerDay, days });

    return {
        cityKey,
        city: params.city,
        title: `${params.city} · ${days} ${days === 1 ? 'Day' : 'Days'}`,
        subtitle: `${params.startDate} · ${params.vehicle} (${mileage} km/L)`,
        homeCity: params.homeCity,
        days,
        itin,
        summary: costs,
        total: costs.total,
        budget: Number(params.budget) || 0,
    };
}

export function usePlan(params) {
    const { trips } = useTrips();
    return useMemo(
        () => computePlan(params, trips),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            trips,
            params.tripId,
            params.city,
            params.days,
            params.mileage,
            params.petrol,
            params.food,
            params.picked,
            params.startTime,
            params.startDate,
            params.vehicle,
            params.budget,
            params.homeCity,
        ]
    );
}
