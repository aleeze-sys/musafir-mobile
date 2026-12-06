import { useMemo } from 'react';

import { ITINERARIES, PLACES, getTrip } from '@/data';
import { buildItinerary, costSummary } from '@/data/planner';

export function usePlan(params) {
    return useMemo(() => {
        if (params.tripId) {
            const trip = getTrip(params.tripId);
            return {
                cityKey: trip.id,
                city: trip.city,
                title: `${trip.city} · ${trip.days} Days`,
                subtitle: `${trip.dates} · ${trip.vehicle} (${trip.mileage} km/L)`,
                days: trip.days,
                itin: ITINERARIES[trip.id] ?? {},
                summary: trip.summary,
                total: trip.spent,
                budget: trip.budget,
                image: trip.image,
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
    }, [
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
    ]);
}
