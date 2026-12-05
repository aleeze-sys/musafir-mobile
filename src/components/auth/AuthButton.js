
import {
    Pressable,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

import { colors, fonts, radius } from '../../constants/theme';

export default function AuthButton({
    title,
    onPress,
    loading = false,
    disabled = false,
}) {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                pressed && !disabled && styles.pressed,
                disabled && styles.disabled,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={colors.white} />
            ) : (
                <Text style={styles.buttonText}>{title}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: 54,
        backgroundColor: colors.accent,
        borderRadius: radius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },

    buttonText: {
        fontFamily: fonts.bodyBold,
        fontSize: 15,
        color: colors.white,
    },

    pressed: {
        opacity: 0.85,
    },

    disabled: {
        opacity: 0.5,
    },
});
