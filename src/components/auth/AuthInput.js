
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
} from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, radius } from '../../constants/theme';

export default function AuthInput({
    label,
    icon,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    autoCapitalize = 'none',
    error,
    rightIcon,
    onRightPress,
}) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <View
                style={[
                    styles.inputContainer,
                    error && styles.inputError,
                ]}
            >
                <MaterialIcons
                    name={icon}
                    size={20}
                    color={colors.inkMuted}
                />

                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#A8A29E"
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
                />

                {rightIcon && (
                    <Pressable onPress={onRightPress} hitSlop={10}>
                        <MaterialIcons
                            name={rightIcon}
                            size={21}
                            color={colors.inkMuted}
                        />
                    </Pressable>
                )}
            </View>

            {error ? (
                <Text style={styles.errorText}>{error}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },

    label: {
        fontFamily: fonts.bodySemi,
        fontSize: 13,
        color: colors.ink,
        marginBottom: 8,
    },

    inputContainer: {
        minHeight: 54,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.line,
        borderRadius: radius.md,
        backgroundColor: colors.surfaceCard,
        paddingHorizontal: 14,
    },

    inputError: {
        borderColor: colors.over,
    },

    input: {
        flex: 1,
        marginLeft: 11,
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.ink,
        paddingVertical: 12,
    },

    errorText: {
        fontFamily: fonts.body,
        fontSize: 11,
        color: colors.over,
        marginTop: 5,
    },
});
