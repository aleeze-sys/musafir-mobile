import { useEffect, useState } from 'react';
import { BackHandler, Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { AccentButton, BottomBar, CircleIconButton, Pill, T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors, radius } from '@/constants/theme';
import { rs } from '@/data';
import { COVERS, FALLBACK_COVER, USE_PHOTOS } from '@/data/covers';
import { dayTotals, fmtDuration } from '@/data/planner';
import { usePlan } from '@/features/trip/usePlan';

export default function ItineraryScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams();
    const plan = usePlan(params);
    const isNew = params.fresh === '1'; // just generated: Back goes to Home
    const [day, setDay] = useState(1);

    // After generating, Back goes to Home (not back through the planning screens).
    function goBack() {
        if (isNew) router.navigate(routes.tabs);
        else if (router.canGoBack()) router.back();
        else router.replace(routes.tabs);
    }
    useEffect(() => {
        if (!isNew) return undefined;
        const sub = BackHandler.addEventListener('hardwareBackPress', () => {
            router.navigate(routes.tabs);
            return true;
        });
        return () => sub.remove();
    }, [isNew, router]);

    const dayKeys = Array.from({ length: plan.days }, (_, i) => i + 1);
    const stops = plan.itin[day] ?? [];
    const totals = dayTotals(stops);
    const over = plan.budget > 0 && plan.total > plan.budget;
    const cover = COVERS[plan.cityKey] ?? FALLBACK_COVER;

    const firstLegIndex = stops.findIndex((s) => s.legFromPrev);

    function openRoute(index) {
        const stop = stops[index];
        const prev = stops[index - 1];
        router.push({
            pathname: routes.route,
            params: {
                from: prev.name,
                to: stop.name,
                distance: stop.legFromPrev.distance,
                time: stop.legFromPrev.time,
                via: stop.legFromPrev.via ?? '',
                fuel: String(stop.legFromPrev.fuel ?? 0),
                city: plan.city,
                day: String(day),
                leg: String(index),
            },
        });
    }

    return (
        <View style={styles.root}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={[styles.hero, { paddingTop: insets.top + 12, backgroundColor: cover.bg }]}>
                    {USE_PHOTOS && plan.image ? (
                        <Image source={plan.image} style={StyleSheet.absoluteFill} resizeMode="cover" />
                    ) : (
                        <>
                            <View style={styles.circleLg} />
                            <MaterialIcons
                                name={cover.icon}
                                size={90}
                                color="rgba(255,255,255,0.18)"
                                style={styles.heroIcon}
                            />
                        </>
                    )}
                    <CircleIconButton
                        icon="chevron-left"
                        label="Go back"
                        onPress={goBack}
                    />
                    <View style={{ marginTop: 'auto' }}>
                        <T v="heading" color={colors.white}>
                            {plan.title}
                        </T>
                        <T v="label" color="rgba(255,255,255,0.85)">
                            {plan.subtitle}
                        </T>
                        {!!plan.homeCity && (
                            <T v="label" color="rgba(255,255,255,0.85)">
                                Round trip from {plan.homeCity}
                            </T>
                        )}
                    </View>
                </View>

                <View style={styles.body}>
                    {/* Cost summary */}
                    <View style={styles.metricRow}>
                        {[
                            ['Fuel', plan.summary.fuel],
                            ['Fees', plan.summary.fees],
                            ['Food', plan.summary.food],
                            ['Highway', plan.summary.highway],
                        ].map(([label, value]) => (
                            <View key={label} style={{ flex: 1 }}>
                                <T v="label" color={colors.inkMuted}>
                                    {label}
                                </T>
                                <T v="monoMd" style={{ marginTop: 4 }}>
                                    {rs(value)}
                                </T>
                            </View>
                        ))}
                    </View>

                    <View style={styles.rowBetween}>
                        <T v="title">Choose day</T>
                        {stops.length > 1 && (
                            <T v="label" color={colors.inkMuted}>
                                {totals.km.toFixed(1)} km · {fmtDuration(totals.mins)}
                            </T>
                        )}
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
                        {dayKeys.map((d) => (
                            <Pill
                                key={d}
                                label={`Day ${d} (${(plan.itin[d] ?? []).length})`}
                                active={day === d}
                                onPress={() => setDay(d)}
                            />
                        ))}
                    </ScrollView>

                    {stops.length === 0 && (
                        <View style={styles.free}>
                            <MaterialIcons name="beach-access" size={24} color={colors.inkMuted} />
                            <T v="body" color={colors.inkMuted}>
                                Free day, nothing planned.
                            </T>
                        </View>
                    )}

                    {stops.map((stop, i) => (
                        <View key={stop.id}>
                            {stop.legFromPrev && (
                                <Tap
                                    onPress={() => openRoute(i)}
                                    label={`Route to ${stop.name}`}
                                    style={styles.leg}
                                >
                                    <MaterialIcons name="directions-car" size={18} color={colors.inkMuted} />
                                    <T v="label" color={colors.inkMuted} style={{ flex: 1 }}>
                                        {stop.legFromPrev.distance} · {stop.legFromPrev.time}
                                        {stop.legFromPrev.via ? ` via ${stop.legFromPrev.via}` : ''}
                                    </T>
                                    <MaterialIcons name="chevron-right" size={20} color={colors.inkMuted} />
                                </Tap>
                            )}
                            <View style={styles.stop}>
                                <T v="title">
                                    {i + 1}. {stop.name}
                                </T>
                                <T v="label" color={colors.inkMuted}>
                                    {stop.time} · Entry {rs(stop.fee)}
                                    {stop.est ? ' (est.)' : ''}
                                </T>
                                {!!stop.warning && (
                                    <View style={styles.warn}>
                                        <MaterialIcons name="warning-amber" size={16} color={colors.warn} />
                                        <T v="label" color={colors.warn} style={{ flex: 1 }}>
                                            {stop.warning}
                                        </T>
                                    </View>
                                )}
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>

            <BottomBar>
                <View>
                    <T v="monoLg" color={over ? '#FCA5A5' : colors.white}>
                        {rs(plan.total)}
                    </T>
                    <T v="label" color="rgba(255,255,255,0.7)">
                        {plan.budget > 0 ? `of ${rs(plan.budget)} budget` : 'Estimated total'}
                    </T>
                </View>
                <AccentButton
                    title="Route Details"
                    icon="alt-route"
                    disabled={firstLegIndex < 0}
                    onPress={() => openRoute(firstLegIndex)}
                />
            </BottomBar>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },
    content: { paddingBottom: 120 },
    hero: {
        height: 230,
        paddingHorizontal: 16,
        paddingBottom: 18,
        borderBottomLeftRadius: radius.xxl,
        borderBottomRightRadius: radius.xxl,
        overflow: 'hidden',
    },
    circleLg: {
        position: 'absolute',
        right: -50,
        top: -40,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    heroIcon: { position: 'absolute', right: 24, bottom: 20 },
    body: { padding: 16, gap: 14 },
    metricRow: {
        flexDirection: 'row',
        gap: 8,
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.line,
    },
    rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    pills: { gap: 8 },
    stop: {
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.line,
        padding: 16,
        gap: 4,
    },
    leg: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginVertical: 8,
        marginHorizontal: 4,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.line,
        borderStyle: 'dashed',
    },
    warn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 8,
        padding: 10,
        borderRadius: radius.md,
        backgroundColor: colors.warnSoft,
    },
    free: { alignItems: 'center', gap: 8, paddingVertical: 32 },
});
