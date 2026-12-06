import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { TRIPS as SAMPLE_TRIPS } from '@/data/trips';

const STORAGE_KEY = 'musafir:trips:v2';
const OLD_KEY = 'musafir:savedTrips:v1'; // earlier version stored only generated trips

const TripsContext = createContext(null);

export function TripsProvider({ children }) {
    // Every trip lives in this one list, so every trip (sample ones too) can be deleted.
    const [trips, setTrips] = useState(SAMPLE_TRIPS);
    const [ready, setReady] = useState(false);

    // Load once on startup. First run seeds the sample trips.
    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) {
                    if (alive) setTrips(JSON.parse(raw));
                } else {
                    const old = await AsyncStorage.getItem(OLD_KEY);
                    if (old && alive) setTrips([...JSON.parse(old), ...SAMPLE_TRIPS]);
                }
            } catch (e) {
                console.warn('[trips] could not load', e);
            } finally {
                if (alive) setReady(true);
            }
        })();
        return () => {
            alive = false;
        };
    }, []);

    // Save on every change (never before the first load has finished).
    useEffect(() => {
        if (!ready) return;
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(trips)).catch((e) =>
            console.warn('[trips] could not save', e)
        );
    }, [trips, ready]);

    // Add a trip on top, or replace it in place if the same id exists (no duplicates).
    const saveTrip = useCallback((trip) => {
        setTrips((old) =>
            old.some((t) => t.id === trip.id)
                ? old.map((t) => (t.id === trip.id ? trip : t))
                : [trip, ...old]
        );
    }, []);

    const removeTrip = useCallback((id) => {
        setTrips((old) => old.filter((t) => t.id !== id));
    }, []);

    const value = useMemo(() => ({ trips, saveTrip, removeTrip }), [trips, saveTrip, removeTrip]);
    return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
}

export function useTrips() {
    const ctx = useContext(TripsContext);
    if (!ctx) throw new Error('useTrips must be used inside <TripsProvider>');
    return ctx;
}
