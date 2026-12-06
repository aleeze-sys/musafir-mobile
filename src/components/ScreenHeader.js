import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { routes } from '@/constants/routes';
import { colors } from '@/constants/theme';

import { CircleIconButton, T } from './ui';

export default function ScreenHeader({ title, sub, fallback = routes.tabs }) {
    const router = useRouter();
    return (
        <View style={styles.row}>
            <CircleIconButton
                icon="chevron-left"
                label="Go back"
                onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback))}
            />
            <View style={{ flex: 1 }}>
                <T v="heading" numberOfLines={1}>
                    {title}
                </T>
                {!!sub && (
                    <T v="label" color={colors.inkMuted} numberOfLines={1}>
                        {sub}
                    </T>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 8 },
});
