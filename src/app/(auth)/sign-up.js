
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
import { useRouter } from 'expo-router';

import AuthButton from '@/components/auth/AuthButton';
import AuthInput from '@/components/auth/AuthInput';
import { routes } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';
import { colors, fonts, radius } from '@/constants/theme';

import logo from '@/assets/images/logo.png';

export default function SignUpScreen() {
    const router = useRouter();
    const { signUp } = useAuth();
    const [loading, setLoading] = useState(false);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [errors, setErrors] = useState({});

    function validateForm() {
        const newErrors = {};

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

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

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSignUp() {
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            // Creates the account, saves it on this phone and signs the user in.
            await signUp({ name: fullName, email: email.trim() });
            // The root layout's Stack.Protected guard moves the user to Home.
        } catch (e) {
            if (e.code === 'auth/email-already-in-use') {
                setErrors({ email: e.message });
            } else {
                setErrors({ email: e.message || 'Could not create the account. Try again.' });
            }
        } finally {
            setLoading(false);
        }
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
                        <Text style={styles.heading}>Create account</Text>

                     

                        <View style={styles.form}>
                            <AuthInput
                                label="Full name"
                                icon="person-outline"
                                value={fullName}
                                onChangeText={(value) => {
                                    setFullName(value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        fullName: '',
                                    }));
                                }}
                                placeholder="Enter your full name"
                                autoCapitalize="words"
                                error={errors.fullName}
                            />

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
                                placeholder="Create a password"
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

                            <AuthInput
                                label="Confirm password"
                                icon="lock-outline"
                                value={confirmPassword}
                                onChangeText={(value) => {
                                    setConfirmPassword(value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        confirmPassword: '',
                                    }));
                                }}
                                placeholder="Enter your password again"
                                secureTextEntry={!showConfirmPassword}
                                error={errors.confirmPassword}
                                rightIcon={
                                    showConfirmPassword
                                        ? 'visibility'
                                        : 'visibility-off'
                                }
                                onRightPress={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            />

                            <AuthButton
                                title="Create Account"
                                onPress={handleSignUp}
                                loading={loading}
                            />
                        </View>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Already have an account?
                            </Text>

                            <Pressable
                                onPress={() =>
                                    router.replace(routes.signIn)
                                }
                            >
                                <Text style={styles.linkText}>
                                    Sign In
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
        paddingTop: 20,
        paddingBottom: 25,
    },

    header: {
        alignItems: 'center',
        marginBottom: 22,
    },

    logo: {
        width: 85,
        height: 85,
    },

    brandName: {
        fontFamily: fonts.headline,
        fontSize: 27,
        color: colors.ink,
        marginTop: 3,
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
        marginBottom: 22,
        lineHeight: 20,
    },

    form: {
        width: '100%',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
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
        fontFamily: fonts.body,
        fontSize: 11,
        color: colors.inkMuted,
        textAlign: 'center',
        marginTop: 22,
    },
});
