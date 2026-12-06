import { StyleSheet, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { Tap } from '@/components/ui';
import { colors, fonts, radius } from '@/constants/theme';

// `flat` removes the upward overlap that Home uses to tuck the bar under its hero.
export default function SearchBar({ value, onChange, flat = false }) {
    return (
        <View style={[styles.wrap, flat && { marginTop: 4, marginBottom: 4 }]}>
            <View style={styles.search}>
                <MaterialIcons name="search" size={22} color={colors.accent} />
                <TextInput
                    value={value}
                    onChangeText={onChange}
                    placeholder="Search saved trips or cities..."
                    placeholderTextColor={colors.inkMuted}
                    autoCorrect={false}
                    style={styles.input}
                />
                {value.length > 0 && (
                    <Tap onPress={() => onChange('')} label="Clear search">
                        <MaterialIcons name="close" size={18} color={colors.inkMuted} />
                    </Tap>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { paddingHorizontal: 16, marginTop: -28 },
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.lg,
        paddingHorizontal: 16,
        minHeight: 54,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    input: {
        flex: 1,
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.ink,
        paddingVertical: 12,
    },
});
