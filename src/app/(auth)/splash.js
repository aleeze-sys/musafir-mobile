
import { useEffect } from 'react';
import {
    Image,
    View,
    Text,
    StyleSheet,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { routes } from '@/constants/routes';
import { colors, fonts } from '@/constants/theme';

import logo from '@/assets/images/logo.png';

export default function SplashScreen() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace(routes.signIn);
        }, 2000);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.surface}
            />

            <View style={styles.content}>
             <Image source={logo} style={styles.logo} resizeMode="contain" />
                <Text style={styles.brandName}>
                    Musafir
                </Text>

               
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
    },

    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    brandName: {
        fontFamily: fonts.headline,
        fontSize: 34,
        color: colors.ink,
        marginTop: 16,
        letterSpacing: -0.8,
    },

    tagline: {
        fontFamily: fonts.body,
        fontSize: 13,
        color: colors.inkMuted,
        marginTop: 8,
        textAlign: 'center',
    },
});
