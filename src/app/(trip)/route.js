import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';

import ScreenHeader from '@/components/ScreenHeader';
import { AccentButton, BottomBar, T } from '@/components/ui';
import { colors, fonts, radius } from '@/constants/theme';
import { ROUTE_STEPS, rs } from '@/data';

// Detailed steps only exist for this one demo leg; other legs get a simple summary
// until a routing API (OSRM / OpenRouteService) is connected.
function stepsFor(p) {
    if (p.from === 'Badshahi Mosque' && p.to === 'Shalimar Gardens') return ROUTE_STEPS;
    return [
        {
            icon: 'straight',
            text: 'Head toward ',
            bold: p.to,
            after: p.via ? ` via ${p.via}` : '',
            meta: `${p.distance} · ${p.time}`,
        },
        { icon: 'flag', text: 'Arrive at ', bold: p.to, meta: 'Destination' },
    ];
}

export default function RouteScreen() {
    const p = useLocalSearchParams();
    const steps = stepsFor(p);

    function navigate() {
        const q = encodeURIComponent(`${p.to}, ${p.city}, Pakistan`);
        Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`);
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ScreenHeader
                title="Route Details"
                sub={`Day ${p.day} · Leg ${p.leg} · Road route`}
                fallback="/(tabs)"
            />
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* From / To */}
                <View style={styles.routeCard}>
                    <View style={styles.points}>
                        <View style={styles.dotOutline} />
                        <View style={styles.dash} />
                        <View style={styles.dotFilled} />
                    </View>
                    <View style={{ flex: 1, justifyContent: 'space-between', gap: 22 }}>
                        <View>
                            <T v="label" color={colors.inkMuted}>
                                FROM
                            </T>
                            <T v="title">{p.from}</T>
                        </View>
                        <View>
                            <T v="label" color={colors.inkMuted}>
                                TO
                            </T>
                            <T v="title">{p.to}</T>
                        </View>
                    </View>
                </View>

                <View style={styles.metricRow}>
                    {[
                        ['Distance', p.distance],
                        ['Drive time', p.time],
                        ['Fuel', rs(Number(p.fuel) || 0)],
                    ].map(([label, value]) => (
                        <View key={label} style={{ flex: 1 }}>
                            <T v="label" color={colors.inkMuted}>
                                {label}
                            </T>
                            <T v="monoMd" style={{ marginTop: 4 }}>
                                {value}
                            </T>
                        </View>
                    ))}
                </View>

                <T v="title">Turn-by-turn steps</T>
                {steps.map((s, i) => {
                    const last = i === steps.length - 1;
                    return (
                        <View key={i} style={styles.step}>
                            <View style={[styles.stepIcon, last && { backgroundColor: colors.okSoft }]}>
                                <MaterialIcons name={s.icon} size={22} color={last ? colors.ok : colors.white} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <T v="body">
                                    {s.text}
                                    <T v="body" style={{ fontFamily: fonts.bodyBold }}>
                                        {s.bold}
                                    </T>
                                    {s.after ?? ''}
                                </T>
                                <T v="label" color={colors.inkMuted}>
                                    {s.meta}
                                </T>
                            </View>
                        </View>
                    );
                })}

                <T v="label" color={colors.inkMuted} style={{ textAlign: 'center', marginVertical: 16 }}>
                    Map data © OpenStreetMap contributors
                </T>
            </ScrollView>

            <BottomBar>
                <View>
                    <T v="monoLg" color={colors.white}>
                        {rs(Number(p.fuel) || 0)}
                    </T>
                    <T v="label" color="rgba(255,255,255,0.7)">
                        {p.distance} · {p.time} drive
                    </T>
                </View>
                <AccentButton title="Navigate" icon="navigation" onPress={navigate} />
            </BottomBar>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    content: { padding: 16, paddingBottom: 120, gap: 14 },
    routeCard: {
        flexDirection: 'row',
        gap: 14,
        padding: 18,
        borderRadius: radius.xl,
        backgroundColor: colors.surfaceCard,
        borderWidth: 1,
        borderColor: colors.line,
    },
    points: { alignItems: 'center', paddingVertical: 6 },
    dotOutline: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.accent },
    dash: { flex: 1, width: 2, backgroundColor: colors.line, marginVertical: 4 },
    dotFilled: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.accent },
    metricRow: {
        flexDirection: 'row',
        gap: 8,
        paddingVertical: 14,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.line,
    },
    step: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        padding: 14,
        borderRadius: radius.lg,
        backgroundColor: colors.surfaceCard,
        borderWidth: 1,
        borderColor: colors.line,
    },
    stepIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.navDark,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
