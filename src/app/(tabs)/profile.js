import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors, radius } from '@/constants/theme';
import { USER } from '@/data';
import { useAuth } from '@/features/auth/AuthContext';

// Basic profile for now: account info + sign out.
export default function ProfileScreen() {
    const router = useRouter();
    const { user, signOut } = useAuth();

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.content}>
                <View style={styles.avatar}>
                    <T v="display" color={colors.white}>
                        {(user?.name || user?.email || '?')[0].toUpperCase()}
                    </T>
                </View>
                <T v="heading" numberOfLines={1}>
                    {user?.name}
                </T>
                <T v="label" color={colors.inkMuted} numberOfLines={1}>
                    {user?.email}
                </T>
                <T v="label" color={colors.inkMuted}>
                    {USER.petrolNote}
                </T>

                <Tap
                    onPress={signOut /* the root guard sends the user back to the auth screens */}
                    label="Sign out"
                    style={styles.signOut}
                >
                    <MaterialIcons name="logout" size={20} color={colors.accent} />
                    <T v="bodyLg" color={colors.accent}>
                        Sign out
                    </T>
                </Tap>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    content: { alignItems: 'center', padding: 24, gap: 8, paddingTop: 48 },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: colors.navDark,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    signOut: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 32,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: radius.full,
        borderWidth: 1,
        borderColor: colors.accent,
    },
});
