import { Image, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { Badge, T, Tap } from '@/components/ui';
import { colors, radius } from '@/constants/theme';
import { USE_PHOTOS, coverFor } from '@/data/covers';
import { rs } from '@/data';

function TripCover({ trip }) {
    if (USE_PHOTOS) {
        return <Image source={trip.image} style={styles.cover} resizeMode="cover" />;
    }

    const cover = coverFor(trip.cityKey ?? trip.id);
    return (
        <View style={[styles.cover, { backgroundColor: cover.bg }]}>
            <View style={styles.circleLg} />
            <View style={styles.circleSm} />
            <MaterialIcons name={cover.icon} size={64} color="rgba(255,255,255,0.9)" />
        </View>
    );
}

export default function TripCard({ trip, onPress, onDelete, style }) {
    const over = trip.spent > trip.budget;
    const ratio = Math.min(trip.spent / trip.budget, 1);

    return (
        <Tap onPress={onPress} label={`${trip.city} trip`} style={[styles.card, style]}>
            <View>
                <TripCover trip={trip} />
                <View style={styles.tag}>
                    <T v="label" color={colors.ink}>
                        {trip.vehicle}
                    </T>
                </View>
                {!!onDelete && (
                    <Tap onPress={onDelete} label={`Delete ${trip.city} trip`} style={styles.trash}>
                        <MaterialIcons name="delete-outline" size={20} color={colors.over} />
                    </Tap>
                )}
            </View>

            <View style={styles.info}>
                <View style={styles.row}>
                    <T v="title" style={styles.city} numberOfLines={1}>
                        {trip.city}
                    </T>
                    <Badge
                        label={over ? 'Over budget' : 'Within budget'}
                        bg={over ? colors.overSoft : colors.okSoft}
                        fg={over ? colors.over : colors.ok}
                    />
                </View>

                <View style={styles.meta}>
                    <MaterialIcons name="event" size={15} color={colors.inkMuted} />
                    <T v="label" color={colors.inkMuted}>
                        {trip.dates} · {trip.days} days
                    </T>
                </View>

                <View style={styles.amounts}>
                    <T v="monoLg" color={over ? colors.over : colors.ink}>
                        {rs(trip.spent)}
                    </T>
                    <T v="label" color={colors.inkMuted}>
                        / {rs(trip.budget)}
                    </T>
                </View>
                <View style={styles.track}>
                    <View
                        style={[
                            styles.fill,
                            { width: `${ratio * 100}%`, backgroundColor: over ? colors.over : colors.ok },
                        ]}
                    />
                </View>
            </View>
        </Tap>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 250,
        padding: 8,
        borderRadius: radius.xl,
        backgroundColor: colors.surfaceCard,
        borderWidth: 1,
        borderColor: colors.line,
    },
    cover: {
        width: '100%',
        height: 150,
        borderRadius: radius.lg,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleLg: {
        position: 'absolute',
        right: -30,
        top: -30,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    circleSm: {
        position: 'absolute',
        left: 16,
        bottom: -20,
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: 'rgba(0,0,0,0.12)',
    },
    tag: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: colors.white,
        borderRadius: radius.full,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    trash: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    info: { padding: 8, gap: 8 },
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    city: { flex: 1 },
    meta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    amounts: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
    track: {
        height: 5,
        borderRadius: radius.full,
        backgroundColor: colors.track,
        overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: radius.full },
});
