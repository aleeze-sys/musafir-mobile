import { Stack } from 'expo-router';

export default function TripLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            {/* A freshly generated itinerary: block the swipe-back so Back always lands on Home. */}
            <Stack.Screen
                name="itinerary"
                options={({ route }) => ({ gestureEnabled: route.params?.fresh !== '1' })}
            />
        </Stack>
    );
}
