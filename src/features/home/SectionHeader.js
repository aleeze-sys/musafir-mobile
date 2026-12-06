import { StyleSheet, View } from 'react-native';

import { T } from '@/components/ui';
import { colors } from '@/constants/theme';

export default function SectionHeader({ title, action }) {
    return (
        <View style={styles.row}>
            <T v="heading">{title}</T>
            {!!action && (
                <T v="label" color={colors.accent}>
                    {action}
                </T>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginTop: 6,
    },
});
