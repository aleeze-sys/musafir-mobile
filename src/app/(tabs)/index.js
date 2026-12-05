import { useMemo, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { AccentButton, Badge, T, Tap } from '../../components/ui';
import { colors, fonts, radius } from '../../constants/theme';
import { CITIES, TRIPS, USER, cityName, rs } from '../../data/mock';
import { IMAGES } from '../../data/images';

const CITY_ICONS = {
    Lahore: 'location-city',
    Islamabad: 'account-balance',
    Murree: 'terrain',
    Hunza: 'landscape',
    Skardu: 'water',
    Swat: 'park',
    Karachi: 'waves',
};

function SectionHeader({ title, action }) {
    return (
        <View style={styles.sectionHeader}>
            <T v="heading">{title}</T>
            {!!action && (
                <T v="label" color={colors.accent}>
                    {action}
                </T>
            )}
        </View>
    );
}

function DestinationTile({ city, onPress }) {
    return (
        <Tap onPress={onPress} label={`Plan a trip to ${city}`} style={styles.tile}>
            <MaterialIcons name={CITY_ICONS[city] ?? 'place'} size={28} color={colors.accent} />
            <T v="label" color={colors.ink}>
                {city}
            </T>
        </Tap>
    );
}

function TripCard({ trip, onPress }) {
    const over = trip.spent > trip.budget;
    const ratio = Math.min(trip.spent / trip.budget, 1);

    return (
        <Tap onPress={onPress} label={`${trip.city} trip`} style={styles.tripCard}>
            <Image source={trip.image} style={StyleSheet.absoluteFill} resizeMode="cover" />
            <View style={styles.tripShade} />

            <View style={styles.tripTop}>
                <Badge
                    label={over ? 'Over budget' : 'Within budget'}
                    bg={over ? colors.overSoft : colors.okSoft}
                    fg={over ? colors.over : colors.ok}
                />
            </View>

            <View style={styles.tripBottom}>
                <T v="heading" color={colors.white}>
                    {trip.city}
                </T>
                <View style={styles.metaRow}>
                    <MaterialIcons name="event" size={13} color="rgba(255,255,255,0.85)" />
                    <T v="label" color="rgba(255,255,255,0.85)">
                        {trip.dates} · {trip.days} days · {trip.vehicle}
                    </T>
                </View>
                <View style={styles.amountRow}>
                    <T v="monoLg" color={colors.white}>
                        {rs(trip.spent)}
                    </T>
                    <T v="label" color="rgba(255,255,255,0.75)">
                        / {rs(trip.budget)}
                    </T>
                </View>
                <View style={styles.track}>
                    <View
                        style={[
                            styles.fill,
                            { width: `${ratio * 100}%`, backgroundColor: over ? '#FCA5A5' : '#86EFAC' },
                        ]}
                    />
                </View>
            </View>
        </Tap>
    );
}

export default function HomeScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [query, setQuery] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);

    const trips = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? TRIPS.filter((t) => t.city.toLowerCase().includes(q)) : TRIPS;
    }, [query]);

    function planTrip(city) {
        router.push({ pathname: '/(tabs)/new-trip', params: city ? { city } : {} });
    }

    function signOut() {
        setMenuOpen(false);
        router.replace('/(auth)/sign-in');
    }

    return (
        <View style={styles.root}>
            <ScrollView
                contentContainerStyle={{ paddingBottom: 32 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Hero */}
                <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
                    <Image source={IMAGES.hunza} style={StyleSheet.absoluteFill} resizeMode="cover" />
                    <View style={styles.heroShade} />

                    <View style={styles.heroTop}>
                        <View>
                            <T v="title" color={colors.white} style={{ fontFamily: fonts.headline, fontSize: 22 }}>
                                Musafir
                            </T>
                            <T v="label" color="rgba(255,255,255,0.85)" style={{ letterSpacing: 1.6 }}>
                                EXPLORE PAKISTAN
                            </T>
                        </View>

                        <Tap onPress={() => setMenuOpen(true)} label="Account">
                            <View style={styles.avatar}>
                                <T v="title" color={colors.white}>
                                    {USER.email[0].toUpperCase()}
                                </T>
                            </View>
                        </Tap>
                    </View>
                </View>

                {/* Search, overlapping the hero */}
                <View style={styles.searchWrap}>
                    <View style={styles.search}>
                        <MaterialIcons name="search" size={22} color={colors.accent} />
                        <TextInput
                            value={query}
                            onChangeText={setQuery}
                            placeholder="Search saved trips or cities..."
                            placeholderTextColor={colors.inkMuted}
                            autoCorrect={false}
                            style={styles.searchInput}
                        />
                        {query.length > 0 && (
                            <Tap onPress={() => setQuery('')} label="Clear search">
                                <MaterialIcons name="close" size={18} color={colors.inkMuted} />
                            </Tap>
                        )}
                    </View>
                </View>

                <View style={styles.body}>
                    {/* Petrol chip */}
                    <View style={styles.chip}>
                        <MaterialIcons name="local-gas-station" size={16} color={colors.accent} />
                        <T v="label" color={colors.ink}>
                            {USER.petrolNote}
                        </T>
                    </View>

                    {/* Destinations */}
                    <SectionHeader title="Destinations" />
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.hList}
                    >
                        {CITIES.map((label) => {
                            const city = cityName(label);
                            return <DestinationTile key={label} city={city} onPress={() => planTrip(city)} />;
                        })}
                    </ScrollView>

                    {/* Saved trips */}
                    <SectionHeader title="Saved Trips" action={`${TRIPS.length} saved`} />
                    {trips.length === 0 ? (
                        <View style={styles.empty}>
                            <T v="body" color={colors.inkMuted}>
                                No trips match “{query.trim()}”.
                            </T>
                        </View>
                    ) : (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.hList}
                        >
                            {trips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onPress={() => {
                                        // Itinerary screen comes next.
                                    }}
                                />
                            ))}
                        </ScrollView>
                    )}

                    {/* Plan another trip */}
                    <View style={styles.planCard}>
                        <T v="title" color={colors.white}>
                            Where will you go next?
                        </T>
                        <T v="body" color="rgba(255,255,255,0.75)">
                            Build a route, choose attractions and plan your budget.
                        </T>
                        <View style={{ alignSelf: 'flex-start', marginTop: 10 }}>
                            <AccentButton title="New Trip" icon="add" onPress={() => planTrip()} />
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Account menu */}
            <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
                <Pressable style={styles.scrim} onPress={() => setMenuOpen(false)}>
                    <Pressable style={[styles.menu, { top: insets.top + 64 }]} onPress={() => {}}>
                        <T v="label" color={colors.inkMuted}>
                            Signed in as
                        </T>
                        <T v="bodyLg" numberOfLines={1} style={{ fontFamily: fonts.bodySemi }}>
                            {USER.email}
                        </T>
                        <View style={styles.divider} />
                        <Tap onPress={signOut} label="Sign out" style={styles.menuRow}>
                            <MaterialIcons name="logout" size={20} color={colors.accent} />
                            <T v="bodyLg" color={colors.accent} style={{ fontFamily: fonts.bodySemi }}>
                                Sign out
                            </T>
                        </Tap>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },

    hero: {
        height: 210,
        paddingHorizontal: 20,
        borderBottomLeftRadius: radius.xxl,
        borderBottomRightRadius: radius.xxl,
        overflow: 'hidden',
        justifyContent: 'flex-start',
    },
    heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(27,25,23,0.38)' },
    heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.accent,
        borderWidth: 2,
        borderColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },

    searchWrap: { paddingHorizontal: 16, marginTop: -28 },
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.lg,
        paddingHorizontal: 16,
        minHeight: 54,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    searchInput: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: colors.ink, paddingVertical: 12 },

    body: { paddingTop: 16, gap: 14 },
    chip: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginLeft: 16,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: radius.full,
        backgroundColor: colors.surfaceCard,
        borderWidth: 1,
        borderColor: colors.line,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginTop: 6,
    },
    hList: { paddingHorizontal: 16, gap: 12 },

    tile: {
        width: 84,
        height: 84,
        borderRadius: radius.lg,
        backgroundColor: colors.surfaceCard,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },

    tripCard: {
        width: 240,
        height: 270,
        borderRadius: radius.xl,
        overflow: 'hidden',
        justifyContent: 'space-between',
        padding: 14,
        backgroundColor: colors.navDark,
    },
    tripShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(27,25,23,0.35)' },
    tripTop: { flexDirection: 'row' },
    tripBottom: { gap: 4 },
    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    amountRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 6 },
    track: {
        height: 5,
        borderRadius: radius.full,
        backgroundColor: 'rgba(255,255,255,0.3)',
        overflow: 'hidden',
        marginTop: 4,
    },
    fill: { height: '100%', borderRadius: radius.full },

    empty: { paddingVertical: 24, alignItems: 'center' },

    planCard: {
        marginHorizontal: 16,
        marginTop: 6,
        backgroundColor: colors.navDark,
        borderRadius: radius.xl,
        padding: 20,
        gap: 6,
    },

    scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
    menu: {
        position: 'absolute',
        right: 16,
        width: 260,
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.lg,
        padding: 16,
        gap: 4,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
        elevation: 8,
    },
    divider: { height: 1, backgroundColor: colors.line, marginVertical: 10 },
    menuRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
});
