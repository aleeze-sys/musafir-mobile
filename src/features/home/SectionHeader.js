import { StyleSheet, View } from 'react-native';

import { T, Tap } from '@/components/ui';
import { colors } from '@/constants/theme';

export default function SectionHeader({ title, action, onActionPress }) {
    return (
        <View style={styles.row}>
            <T v="heading">{title}</T>
            {!!action &&
                (onActionPress ? (
                    <Tap onPress={onActionPress} label={action} style={styles.action}>
                        <T v="label" color={colors.accent}>
                            {action}
                        </T>
                    </Tap>
                ) : (
                    <T v="label" color={colors.accent}>
                        {action}
                    </T>
                ))}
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
    action: { paddingVertical: 6, paddingLeft: 12 },
});
