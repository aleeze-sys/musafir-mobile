import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import ConfirmDialog from '@/components/ConfirmDialog';
import ScreenHeader from '@/components/ScreenHeader';
import { T } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors } from '@/constants/theme';
import SearchBar from '@/features/home/SearchBar';
import TripCard from '@/features/home/TripCard';
import { useTrips } from '@/features/trip/TripsContext';

export default function AllTripsScreen() {
    const router = useRouter();
    const { trips, removeTrip } = useTrips();
    const [query, setQuery] = useState('');
    const [toDelete, setToDelete] = useState(null);

    const shown = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? trips.filter((t) => t.city.toLowerCase().includes(q)) : trips;
    }, [query, trips]);

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <ScreenHeader
                title="All Trips"
                sub={`${trips.length} saved ${trips.length === 1 ? 'trip' : 'trips'}`}
                fallback={routes.tabs}
            />
            <SearchBar value={query} onChange={setQuery} flat />

            <FlatList
                data={shown}
                keyExtractor={(trip) => trip.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TripCard
                        trip={item}
                        style={{ width: '100%' }}
                        onPress={() => router.push({ pathname: routes.itinerary, params: { tripId: item.id } })}
                        onDelete={() => setToDelete(item)}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <T v="body" color={colors.inkMuted}>
                            {trips.length === 0 ? 'No trips yet.' : `No trips match “${query.trim()}”.`}
                        </T>
                    </View>
                }
            />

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
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    list: { padding: 16, paddingBottom: 24, gap: 14 },
    empty: { paddingVertical: 40, alignItems: 'center' },
});
