import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

const SESSION_KEY = 'musafir.session.v1';
const ACCOUNTS_KEY = 'musafir:accounts:v1';

const isWeb = Platform.OS === 'web';

const AuthContext = createContext(null);

const normalize = (email) => String(email).trim().toLowerCase();

// Accounts live in AsyncStorage (works on phone and web).
async function readJson(key, fallback) {
    try {
        const raw = await AsyncStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

// The session uses SecureStore on phones. SecureStore does not work on web,
// so web uses localStorage.
async function readSession() {
    try {
        const raw = isWeb
            ? localStorage.getItem(SESSION_KEY)
            : await SecureStore.getItemAsync(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

async function writeSession(user) {
    const raw = JSON.stringify(user);
    if (isWeb) localStorage.setItem(SESSION_KEY, raw);
    else await SecureStore.setItemAsync(SESSION_KEY, raw);
}

async function removeSession() {
    if (isWeb) localStorage.removeItem(SESSION_KEY);
    else await SecureStore.deleteItemAsync(SESSION_KEY);
}

// NOTE: this is a local stand-in for Firebase Auth. It saves who is signed in
// (name + email) and only lets emails that were registered with signUp sign in.
// It does NOT check or store passwords. When Firebase is added, only the bodies
// of signUp / signIn / signOut below change; the rest of the app keeps using
// useAuth() as it does now.
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true); // true while the saved session is being read

    useEffect(() => {
        readSession()
            .then(setUser)
            .finally(() => setChecking(false));
    }, []);

    const startSession = useCallback(async (nextUser) => {
        await writeSession(nextUser);
        setUser(nextUser);
    }, []);

    // Create an account, save it on this phone, and sign in.
    const signUp = useCallback(
        async ({ name, email }) => {
            const key = normalize(email);
            const accounts = await readJson(ACCOUNTS_KEY, {});
            if (accounts[key]) {
                const error = new Error('An account with this email already exists.');
                error.code = 'auth/email-already-in-use';
                throw error;
            }
            const account = { name: String(name).trim(), email: key };
            await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify({ ...accounts, [key]: account }));
            await startSession(account);
        },
        [startSession]
    );

    // Sign in only if this email was registered on this phone.
    const signIn = useCallback(
        async (email) => {
            const key = normalize(email);
            const accounts = await readJson(ACCOUNTS_KEY, {});
            const account = accounts[key];
            if (!account) {
                const error = new Error('No account found with this email. Please sign up first.');
                error.code = 'auth/user-not-found';
                throw error;
            }
            await startSession(account);
        },
        [startSession]
    );

    // Signing out clears the session only. The account and its trips stay on the phone.
    const signOut = useCallback(async () => {
        await removeSession();
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({ user, checking, signUp, signIn, signOut }),
        [user, checking, signUp, signIn, signOut]
    );
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
}