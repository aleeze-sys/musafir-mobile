import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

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

export default function HomeScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const { trips: allTrips } = useTrips();

    const trips = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? allTrips.filter((trip) => trip.city.toLowerCase().includes(q)) : allTrips;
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

                    <SectionHeader title="Saved Trips" action={`${allTrips.length} saved`} />
                    {trips.length === 0 ? (
                        <View style={styles.empty}>
                            <T v="body" color={colors.inkMuted}>
                                No trips match “{query.trim()}”.
                            </T>
                        </View>
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
                            {trips.map((trip) => (
                                <TripCard key={trip.id} trip={trip} onPress={() => openTrip(trip.id)} />
                            ))}
                        </ScrollView>
                    )}
                </View>
            </ScrollView>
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
