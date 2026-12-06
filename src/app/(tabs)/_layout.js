import { Image, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/constants/theme';

import homeIcon from '@/assets/images/tabIcons/home.png';
import exploreIcon from '@/assets/images/tabIcons/explore.png';

const ICONS = {
    home: homeIcon,
    explore: exploreIcon,
};

function TabIcon({ source, color }) {
    return <Image source={source} style={[styles.icon, { tintColor: color }]} resizeMode="contain" />;
}

export default function TabsLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.inkMuted,
                tabBarLabelStyle: styles.label,
                tabBarStyle: [
                    styles.bar,
                    { height: 58 + insets.bottom, paddingBottom: 8 + insets.bottom },
                ],
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <TabIcon source={ICONS.home} color={color} />,
                }}
            />
            <Tabs.Screen
                name="new-trip"
                options={{
                    title: 'New Trip',
                    tabBarIcon: ({ color }) => <TabIcon source={ICONS.explore} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <MaterialIcons name="person" size={26} color={color} />,
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    bar: {
        backgroundColor: colors.surfaceCard,
        borderTopColor: colors.line,
        borderTopWidth: 1,
        paddingTop: 8,
    },
    label: {
        fontFamily: fonts.bodySemi,
        fontSize: 11,
    },
    icon: {
        width: 24,
        height: 24,
    },
});
