import { StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { T, Tap } from '@/components/ui';
import { colors, radius } from '@/constants/theme';

import { CITY_ICONS } from './cityIcons';

export default function DestinationTile({ city, onPress }) {
    return (
        <Tap onPress={onPress} label={`Plan a trip to ${city}`} style={styles.tile}>
            <View style={styles.icon}>
                <MaterialIcons name={CITY_ICONS[city] ?? 'place'} size={22} color={colors.accent} />
            </View>
            <T v="label" color={colors.ink}>
                {city}
            </T>
        </Tap>
    );
}

const styles = StyleSheet.create({
    tile: {
        width: 92,
        paddingVertical: 14,
        paddingHorizontal: 8,
        borderRadius: radius.lg,
        backgroundColor: colors.surfaceCard,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: colors.line,
    },
    icon: {
        width: 40,
        height: 40,
        borderRadius: 14,
        backgroundColor: colors.accentSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
