import { useMemo } from 'react';

import { ITINERARIES, PLACES } from '@/data';
import { buildItinerary, costSummary } from '@/data/planner';
import { useTrips } from '@/features/trip/TripsContext';

// Trips saved before editing existed (and the 3 sample trips) have no stored inputs,
// so rebuild them from what the trip does have. Returns null if nothing can be edited.
function deriveParams(trip) {
    const cityKey = trip.cityKey ?? trip.id;
    const known = new Set((PLACES[cityKey] ?? []).map((p) => p.id));
    const picked = Object.values(trip.itin ?? ITINERARIES[trip.id] ?? {})
        .flat()
        .map((stop) => stop.id)
        .filter((id) => known.has(id));
    if (!picked.length) return null;

    const firstTime = Object.values(trip.itin ?? ITINERARIES[trip.id] ?? {}).flat()[0]?.time ?? '';
    return {
        city: trip.city,
        startDate: trip.dates,
        days: String(trip.days),
        startTime: firstTime.split(' ')[0] || '09:00',
        hours: '8',
        vehicle: trip.vehicle,
        mileage: String(trip.mileage),
        petrol: '346',
        traffic: 'Normal',
        budget: String(trip.budget),
        food: String(Math.round((trip.summary?.food ?? 0) / (trip.days || 1)) || 1500),
        roundTrip: trip.homeCity ? '1' : '0',
        homeCity: trip.homeCity ?? '',
        picked: picked.join(','),
    };
}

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
            tripId: saved.id,
            params: saved.params ?? deriveParams(saved),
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
