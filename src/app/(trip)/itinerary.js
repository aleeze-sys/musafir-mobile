import { useEffect, useState } from 'react';
import { BackHandler, Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { AccentButton, BottomBar, CircleIconButton, Field, Pill, T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors, radius } from '@/constants/theme';
import { rs } from '@/data';
import { COVERS, FALLBACK_COVER, USE_PHOTOS } from '@/data/covers';
import { dayTotals, fmtDuration } from '@/data/planner';
import { buildTrip } from '@/features/trip/buildTrip';
import { useTrips } from '@/features/trip/TripsContext';
import { usePlan } from '@/features/trip/usePlan';

export default function ItineraryScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams();
    const plan = usePlan(params);
    const isNew = params.fresh === '1'; // just generated: Back goes to Home
    const [day, setDay] = useState(1);
    const { saveTrip } = useTrips();

    // ---- editing (only trips created in the app have the inputs to recalculate) ----
    const canEdit = !!plan.params;
    const [editOpen, setEditOpen] = useState(false);
    const [form, setForm] = useState({});
    const [formErrors, setFormErrors] = useState({});

    function rebuild(nextInput) {
        saveTrip(buildTrip(nextInput, { id: plan.tripId }));
    }

    function removeStop(stopId) {
        const ids = String(plan.params.picked ?? '').split(',').filter(Boolean);
        if (ids.length <= 1) return; // keep at least one place
        rebuild({ ...plan.params, picked: ids.filter((id) => id !== stopId).join(',') });
    }

    function addPlace() {
        router.push({ pathname: routes.attractions, params: { ...plan.params, editId: plan.tripId } });
    }

    function openEdit() {
        setForm({
            days: String(plan.params.days ?? plan.days),
            budget: String(plan.params.budget ?? ''),
            petrol: String(plan.params.petrol ?? ''),
            food: String(plan.params.food ?? ''),
        });
        setFormErrors({});
        setEditOpen(true);
    }

    function saveEdit() {
        const n = (v) => Number(v);
        const errs = {};
        if (!Number.isInteger(n(form.days)) || n(form.days) < 1 || n(form.days) > 14) errs.days = '1 to 14 days';
        if (!(n(form.budget) > 0)) errs.budget = 'Enter your total budget';
        if (!(n(form.petrol) > 0)) errs.petrol = 'Enter petrol price';
        if (String(form.food).trim() === '' || !(n(form.food) >= 0)) errs.food = 'Enter food cost';
        setFormErrors(errs);
        if (Object.keys(errs).length) return;
        rebuild({ ...plan.params, ...form });
        setDay(1);
        setEditOpen(false);
    }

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

    // Route Details works for any day that has a leg (two or more stops).
    const legDay = dayKeys.find((d) => (plan.itin[d] ?? []).some((s) => s.legFromPrev));

    function openFirstRoute() {
        const d = stops.some((s) => s.legFromPrev) ? day : legDay;
        if (!d) return;
        const list = plan.itin[d] ?? [];
        if (d !== day) setDay(d);
        openRoute(list.findIndex((s) => s.legFromPrev), list, d);
    }

    function openRoute(index, list = stops, dayNum = day) {
        const stop = list[index];
        const prev = list[index - 1];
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
                day: String(dayNum),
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
                    <View style={styles.heroTop}>
                        <CircleIconButton icon="chevron-left" label="Go back" onPress={goBack} />
                        {canEdit && <CircleIconButton icon="edit" label="Edit trip" onPress={openEdit} />}
                    </View>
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

                    {stops.length === 1 && (
                        <T v="label" color={colors.inkMuted}>
                            Only one stop on this day, so there is no route between places. Add another place to
                            see Route Details.
                        </T>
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
                                {canEdit && (
                                    <Tap
                                        onPress={() => removeStop(stop.id)}
                                        label={`Remove ${stop.name}`}
                                        style={styles.removeBtn}
                                    >
                                        <MaterialIcons name="delete-outline" size={20} color={colors.over} />
                                    </Tap>
                                )}
                                <T v="title" style={canEdit ? { paddingRight: 36 } : undefined}>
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

                    {canEdit && (
                        <Tap onPress={addPlace} label="Add place" style={styles.addBtn}>
                            <MaterialIcons name="add" size={20} color={colors.accent} />
                            <T v="bodyLg" color={colors.accent}>
                                Add place
                            </T>
                        </Tap>
                    )}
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
                    disabled={!legDay}
                    onPress={openFirstRoute}
                />
            </BottomBar>

            {/* Edit trip settings */}
            <Modal visible={editOpen} transparent animationType="slide" onRequestClose={() => setEditOpen(false)}>
                <Pressable style={styles.backdrop} onPress={() => setEditOpen(false)}>
                    <Pressable style={styles.sheet} onPress={() => {}}>
                        <T v="heading">Edit trip</T>
                        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12 }}>
                            <Field
                                label="Days"
                                value={form.days}
                                onChangeText={(v) => setForm((f) => ({ ...f, days: v }))}
                                keyboardType="number-pad"
                                error={formErrors.days}
                            />
                            <Field
                                label="Total budget (Rs)"
                                value={form.budget}
                                onChangeText={(v) => setForm((f) => ({ ...f, budget: v }))}
                                keyboardType="number-pad"
                                error={formErrors.budget}
                            />
                            <Field
                                label="Petrol price per litre (Rs)"
                                value={form.petrol}
                                onChangeText={(v) => setForm((f) => ({ ...f, petrol: v }))}
                                keyboardType="decimal-pad"
                                error={formErrors.petrol}
                            />
                            <Field
                                label="Food and other per day (Rs)"
                                value={form.food}
                                onChangeText={(v) => setForm((f) => ({ ...f, food: v }))}
                                keyboardType="number-pad"
                                error={formErrors.food}
                            />
                        </ScrollView>
                        <View style={styles.sheetRow}>
                            <Tap onPress={() => setEditOpen(false)} label="Cancel" style={styles.sheetCancel}>
                                <T v="bodyLg">Cancel</T>
                            </Tap>
                            <View style={{ flex: 1 }}>
                                <AccentButton title="Save changes" icon="check" onPress={saveEdit} />
                            </View>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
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
    heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    removeBtn: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
    },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 14,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: colors.accent,
    },
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
    sheet: {
        maxHeight: '85%',
        backgroundColor: colors.surfaceCard,
        borderTopLeftRadius: radius.xl,
        borderTopRightRadius: radius.xl,
        padding: 20,
        gap: 14,
    },
    sheetRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    sheetCancel: { paddingVertical: 12, paddingHorizontal: 16 },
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
