import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { TRIPS as SAMPLE_TRIPS } from '@/data/trips';
import { useAuth } from '@/features/auth/AuthContext';

const KEY_PREFIX = 'musafir:trips:v3:'; // one list per account
const SHARED_KEY = 'musafir:trips:v2'; // earlier versions kept one list for everyone
const OLD_KEY = 'musafir:savedTrips:v1';

const TripsContext = createContext(null);

export function TripsProvider({ children }) {
    const { user } = useAuth();
    const storageKey = user ? KEY_PREFIX + user.email : null;

    // Every trip lives in this one list, so every trip (sample ones too) can be deleted.
    const [trips, setTrips] = useState(SAMPLE_TRIPS);
    // Which account's list is currently in `trips`. We only save once it matches the
    // signed-in account, so one account's trips are never written into another's.
    const [loadedKey, setLoadedKey] = useState(null);

    // Load this account's trips when someone signs in (or switches account).
    useEffect(() => {
        if (!storageKey) {
            setTrips(SAMPLE_TRIPS);
            setLoadedKey(null);
            return undefined;
        }
        let alive = true;
        (async () => {
            let next = SAMPLE_TRIPS; // a brand new account starts with the sample trips
            try {
                const raw = await AsyncStorage.getItem(storageKey);
                if (raw) {
                    next = JSON.parse(raw);
                } else {
                    // First sign in on this phone: carry over trips saved by earlier versions.
                    const shared = await AsyncStorage.getItem(SHARED_KEY);
                    const old = shared ? null : await AsyncStorage.getItem(OLD_KEY);
                    if (shared) next = JSON.parse(shared);
                    else if (old) next = [...JSON.parse(old), ...SAMPLE_TRIPS];
                }
            } catch (e) {
                console.warn('[trips] could not load', e);
            }
            if (alive) {
                setTrips(next);
                setLoadedKey(storageKey);
            }
        })();
        return () => {
            alive = false;
        };
    }, [storageKey]);

    // Save on every change, but only into the account the list was loaded for.
    useEffect(() => {
        if (!storageKey || loadedKey !== storageKey) return;
        AsyncStorage.setItem(storageKey, JSON.stringify(trips)).catch((e) =>
            console.warn('[trips] could not save', e)
        );
    }, [trips, storageKey, loadedKey]);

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
