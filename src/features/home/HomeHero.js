import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { T } from '@/components/ui';
import { colors, radius } from '@/constants/theme';

import logo from '@/assets/images/logo.png';

export default function HomeHero() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.hero, { paddingTop: insets.top + 8 }]}>
            <View style={styles.wash} />
            <Image source={logo} style={styles.logo} resizeMode="contain" />
            <T v="heading" style={styles.line}>
                Where to next?
            </T>
            <T v="body" color={colors.inkMuted} style={styles.sub}>
                Pick a city, or open a trip you already saved.
            </T>
        </View>
    );
}

const styles = StyleSheet.create({
    hero: {
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 44,
        backgroundColor: colors.hero,
        borderBottomLeftRadius: radius.xxl,
        borderBottomRightRadius: radius.xxl,
        overflow: 'hidden',
    },
    wash: {
        position: 'absolute',
        top: -80,
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: colors.heroGlow,
    },
    logo: { width: 108, height: 108, marginBottom: 8 },
    line: { textAlign: 'center' },
    sub: { textAlign: 'center', marginTop: 4, maxWidth: 260 },
});
