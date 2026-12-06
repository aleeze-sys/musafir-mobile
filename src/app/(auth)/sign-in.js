
import { useState } from 'react';

import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    Alert,
    StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import AuthButton from '@/components/auth/AuthButton';
import AuthInput from '@/components/auth/AuthInput';
import { routes } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';
import { colors, fonts, radius } from '@/constants/theme';

import logo from '@/assets/images/logo.png';

export default function SignInScreen() {
    const router = useRouter();
    const { signIn } = useAuth();
    const [loading, setLoading] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    function validateForm() {
        const newErrors = {};

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailPattern.test(email.trim())) {
            newErrors.email = 'Enter a valid email address';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSignIn() {
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            // The root layout's Stack.Protected guard moves the user to Home once signed in.
            await signIn(email.trim(), password);
        } catch (e) {
            setErrors({ password: e.message || 'Could not sign in. Try again.' });
        } finally {
            setLoading(false);
        }
    }

    function handleForgotPassword() {
        if (!email.trim()) {
            Alert.alert(
                'Forgot password',
                'Enter your email address first.'
            );
            return;
        }

        Alert.alert(
            'Forgot password',
            'Password reset functionality will be connected when authentication is implemented.'
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.surface}
            />

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.header}>
                        <Image
                            source={logo}
                            style={styles.logo}
                            resizeMode="contain"
                        />

                        <Text style={styles.brandName}>Musafir</Text>

                       
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.heading}>Welcome back</Text>

                     

                        <View style={styles.form}>
                            <AuthInput
                                label="Email address"
                                icon="mail-outline"
                                value={email}
                                onChangeText={(value) => {
                                    setEmail(value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        email: '',
                                    }));
                                }}
                                placeholder="Enter your email"
                                keyboardType="email-address"
                                error={errors.email}
                            />

                            <AuthInput
                                label="Password"
                                icon="lock-outline"
                                value={password}
                                onChangeText={(value) => {
                                    setPassword(value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        password: '',
                                    }));
                                }}
                                placeholder="Enter your password"
                                secureTextEntry={!showPassword}
                                error={errors.password}
                                rightIcon={
                                    showPassword
                                        ? 'visibility'
                                        : 'visibility-off'
                                }
                                onRightPress={() =>
                                    setShowPassword(!showPassword)
                                }
                            />

                            <Pressable
                                style={styles.forgotButton}
                                onPress={handleForgotPassword}
                            >
                                <Text style={styles.forgotText}>
                                    Forgot password?
                                </Text>
                            </Pressable>

                            <AuthButton
                                title="Sign In"
                                onPress={handleSignIn}
                                loading={loading}
                            />
                        </View>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Don't have an account?
                            </Text>

                            <Pressable
                                onPress={() =>
                                    router.push(routes.signUp)
                                }
                            >
                                <Text style={styles.linkText}>
                                    Sign Up
                                </Text>
                            </Pressable>
                        </View>
                    </View>

                    
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.surface,
    },

    keyboardView: {
        flex: 1,
    },

    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 25,
        paddingBottom: 25,
    },

    header: {
        alignItems: 'center',
        marginBottom: 30,
    },

    logo: {
        width: 105,
        height: 105,
    },

    brandName: {
        fontFamily: fonts.headline,
        fontSize: 29,
        color: colors.ink,
        marginTop: 5,
    },

    tagline: {
        fontFamily: fonts.body,
        fontSize: 12,
        color: colors.inkMuted,
        marginTop: 5,
        textAlign: 'center',
    },

    card: {
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.line,
        padding: 22,
    },

    heading: {
        fontFamily: fonts.headline,
        fontSize: 24,
        color: colors.ink,
    },

    description: {
        fontFamily: fonts.body,
        fontSize: 13,
        color: colors.inkMuted,
        marginTop: 7,
        marginBottom: 25,
        lineHeight: 20,
    },

    form: {
        width: '100%',
    },

    forgotButton: {
        alignSelf: 'flex-end',
        marginTop: -5,
        marginBottom: 15,
    },

    forgotText: {
        fontFamily: fonts.bodySemi,
        fontSize: 12,
        color: colors.accent,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
        gap: 5,
    },

    footerText: {
        fontFamily: fonts.body,
        fontSize: 13,
        color: colors.inkMuted,
    },

    linkText: {
        fontFamily: fonts.bodyBold,
        fontSize: 13,
        color: colors.accent,
    },

    bottomNote: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
        marginTop: 25,
    },

    bottomNoteText: {
        fontFamily: fonts.body,
        fontSize: 11,
        color: colors.inkMuted,
    },
});
