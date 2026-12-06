import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import ScreenHeader from '@/components/ScreenHeader';
import { AccentButton, BottomBar, Badge, Checkbox, Pill, T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors, radius } from '@/constants/theme';
import { PLACES, rs } from '@/data';
import { PLACE_PICK } from '@/features/trip/draft';
import { buildTrip } from '@/features/trip/buildTrip';
import { useTrips } from '@/features/trip/TripsContext';

export default function AttractionsScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { saveTrip } = useTrips();
    const cityKey = String(params.city ?? 'Lahore').toLowerCase();
    const places = PLACES[cityKey] ?? [];

    const [tab, setTab] = useState('All');
    const editId = params.editId ? String(params.editId) : '';
    const [chosen, setChosen] = useState(() =>
        editId
            ? String(params.picked ?? '').split(',').filter(Boolean)
            : places.filter((p) => p.picked).map((p) => p.id)
    );

    const categories = useMemo(() => ['All', ...new Set(places.map((p) => p.category))], [places]);
    const visible = tab === 'All' ? places : places.filter((p) => p.category === tab);

    const count = chosen.length;
    const valid = count >= PLACE_PICK.min && count <= PLACE_PICK.max;

    function toggle(id) {
        setChosen((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
    }

    function generate() {
        const picked = chosen.join(',');
        // Save first, then open the itinerary for the saved trip.
        if (editId) {
            // Editing: rebuild the same trip, then go back to its itinerary (it updates itself).
            saveTrip(buildTrip({ ...params, picked }, { id: editId }));
            router.back();
            return;
        }
        const trip = buildTrip({ ...params, picked });
        saveTrip(trip);
        console.log('[trips] saved', trip.id);
        router.push({
            pathname: routes.itinerary,
            params: { ...params, picked, tripId: trip.id, fresh: '1' },
        });
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ScreenHeader
                title={`${params.city ?? 'Lahore'} Places`}
                sub={`Pick ${PLACE_PICK.min} to ${PLACE_PICK.max} places`}
                fallback={routes.newTrip}
            />
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <T v="label" color={colors.inkMuted}>
                    {places.length} places found
                </T>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
                    {categories.map((c) => (
                        <Pill key={c} label={c} active={tab === c} onPress={() => setTab(c)} />
                    ))}
                </ScrollView>

                {places.length === 0 && (
                    <T v="body" color={colors.inkMuted} style={{ textAlign: 'center', marginTop: 24 }}>
                        No places found for this area yet.
                    </T>
                )}

                {visible.map((p) => {
                    const on = chosen.includes(p.id);
                    return (
                        <Tap
                            key={p.id}
                            onPress={() => toggle(p.id)}
                            label={`${on ? 'Remove' : 'Add'} ${p.name}`}
                            style={[styles.card, on && { borderColor: colors.accent }]}
                        >
                            <View style={{ flex: 1, gap: 4 }}>
                                <T v="title">{p.name}</T>
                                <View style={styles.metaRow}>
                                    <T v="label" color={colors.inkMuted}>
                                        {p.category} · {p.fee === 0 ? 'Free' : rs(p.fee)} · {p.mins} min
                                    </T>
                                    {p.est && <Badge label="Est. fee" bg={colors.warnSoft} fg={colors.warn} />}
                                </View>
                                <T v="label" color={colors.inkMuted}>
                                    {p.hours}
                                </T>
                            </View>
                            <Checkbox checked={on} onChange={() => toggle(p.id)} />
                        </Tap>
                    );
                })}

                <T v="label" color={colors.inkMuted} style={{ textAlign: 'center', marginVertical: 12 }}>
                    Map data © OpenStreetMap contributors
                </T>
            </ScrollView>

            <BottomBar>
                <View>
                    <T v="monoLg" color={colors.white}>
                        {count} selected
                    </T>
                    <T v="label" color="rgba(255,255,255,0.7)">
                        {count > PLACE_PICK.max
                            ? `Max ${PLACE_PICK.max} places`
                            : `Pick ${PLACE_PICK.min} to ${PLACE_PICK.max} places`}
                    </T>
                </View>
                <AccentButton title={editId ? 'Update trip' : 'Generate'} icon="auto-awesome" onPress={generate} disabled={!valid} />
            </BottomBar>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    content: { padding: 16, paddingBottom: 120, gap: 12 },
    pills: { gap: 8, paddingVertical: 4 },
    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        borderRadius: radius.lg,
        backgroundColor: colors.surfaceCard,
        borderWidth: 1,
        borderColor: colors.line,
    },
});
