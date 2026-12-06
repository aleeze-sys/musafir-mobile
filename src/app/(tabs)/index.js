import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import ConfirmDialog from '@/components/ConfirmDialog';
import { T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors, radius } from '@/constants/theme';
import { CITIES, USER, cityName } from '@/data';
import { useTrips } from '@/features/trip/TripsContext';
import DestinationTile from '@/features/home/DestinationTile';
import HomeHero from '@/features/home/HomeHero';
import SearchBar from '@/features/home/SearchBar';
import SectionHeader from '@/features/home/SectionHeader';
import TripCard from '@/features/home/TripCard';

const HOME_LIMIT = 5; // Home shows the latest few; "View all" opens the full list

export default function HomeScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const { trips: allTrips, removeTrip } = useTrips();
    const [toDelete, setToDelete] = useState(null);

    const trips = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (q) return allTrips.filter((trip) => trip.city.toLowerCase().includes(q));
        return allTrips.slice(0, HOME_LIMIT);
    }, [query, allTrips]);

    function planTrip(city) {
        router.push({ pathname: routes.newTrip, params: city ? { city } : {} });
    }

    function openTrip(tripId) {
        router.push({ pathname: routes.itinerary, params: { tripId } });
    }

    return (
        <View style={styles.root}>
            <ScrollView
                contentContainerStyle={styles.scroll}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <HomeHero />
                <SearchBar value={query} onChange={setQuery} />

                <View style={styles.body}>
                    <View style={styles.chip}>
                        <MaterialIcons name="local-gas-station" size={16} color={colors.accent} />
                        <T v="label" color={colors.ink}>
                            {USER.petrolNote}
                        </T>
                    </View>

                    <SectionHeader title="Destinations" />
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
                        {CITIES.map((label) => {
                            const city = cityName(label);
                            return <DestinationTile key={label} city={city} onPress={() => planTrip(city)} />;
                        })}
                    </ScrollView>

                    <SectionHeader
                        title="Saved Trips"
                        action={allTrips.length > 0 ? `View all (${allTrips.length})` : undefined}
                        onActionPress={() => router.push(routes.allTrips)}
                    />
                    {trips.length === 0 ? (
                        <View style={styles.empty}>
                            <T v="body" color={colors.inkMuted}>
                                {allTrips.length === 0 ? 'No trips yet.' : `No trips match “${query.trim()}”.`}
                            </T>
                        </View>
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
                            {trips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onPress={() => openTrip(trip.id)}
                                    onDelete={() => setToDelete(trip)}
                                />
                            ))}
                        </ScrollView>
                    )}
                </View>
            </ScrollView>

            <ConfirmDialog
                visible={!!toDelete}
                title="Delete this trip?"
                message={toDelete ? `${toDelete.city} (${toDelete.dates}) will be removed from your saved trips.` : ''}
                onCancel={() => setToDelete(null)}
                onConfirm={() => {
                    if (!toDelete) return; // ignore a double tap while the dialog closes
                    removeTrip(toDelete.id);
                    setToDelete(null);
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },
    scroll: { paddingBottom: 96 },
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
    list: { paddingHorizontal: 16, gap: 12 },
    empty: { paddingVertical: 24, alignItems: 'center' },
});
