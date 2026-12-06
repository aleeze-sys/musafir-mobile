import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { TRIPS as SAMPLE_TRIPS } from '@/data/trips';

const STORAGE_KEY = 'musafir:savedTrips:v1';
const TripsContext = createContext(null);

export function TripsProvider({ children }) {
    // Only trips the user generated are stored; the 3 sample trips are always added after them.
    const [mine, setMine] = useState([]);
    const [ready, setReady] = useState(false);

    // Load saved trips once on startup.
    useEffect(() => {
        let alive = true;
        AsyncStorage.getItem(STORAGE_KEY)
            .then((raw) => {
                if (alive && raw) setMine(JSON.parse(raw));
            })
            .catch(() => {})
            .finally(() => alive && setReady(true));
        return () => {
            alive = false;
        };
    }, []);

    // Write back on every change (but never before the first load finished,
    // or we'd overwrite what's on disk with an empty list).
    useEffect(() => {
        if (!ready) return;
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mine)).catch(() => {});
    }, [mine, ready]);

    // Add a trip, or replace it if the same id exists (no duplicates).
    const saveTrip = useCallback((trip) => {
        setMine((old) => [trip, ...old.filter((t) => t.id !== trip.id)]);
    }, []);

    const removeTrip = useCallback((id) => {
        setMine((old) => old.filter((t) => t.id !== id));
    }, []);

    const trips = useMemo(() => [...mine, ...SAMPLE_TRIPS], [mine]);
    const value = useMemo(() => ({ trips, saveTrip, removeTrip }), [trips, saveTrip, removeTrip]);
    return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
}

export function useTrips() {
    const ctx = useContext(TripsContext);
    if (!ctx) throw new Error('useTrips must be used inside <TripsProvider>');
    return ctx;
}
