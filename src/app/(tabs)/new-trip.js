import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import DateField from '@/components/DateField';
import ScreenHeader from '@/components/ScreenHeader';
import { AccentButton, Checkbox, Field, Pill, SelectField, T, Tap } from '@/components/ui';
import { routes } from '@/constants/routes';
import { colors } from '@/constants/theme';
import { CITIES, cityName } from '@/data';
import { TRAFFIC, VEHICLES, toAttractionParams, validateTrip } from '@/features/trip/draft';

function Section({ title, children }) {
    return (
        <View style={{ gap: 12 }}>
            <T v="title">{title}</T>
            {children}
        </View>
    );
}

export default function NewTripScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();

    const initialCity = CITIES.find((c) => cityName(c) === params.city) ?? CITIES[0];
    const [city, setCity] = useState(initialCity);
    const [startDate, setStartDate] = useState('');
    const [days, setDays] = useState('3');
    const [startTime, setStartTime] = useState('09:00 AM');
    const [hours, setHours] = useState('8');
    const [vehicle, setVehicle] = useState('Car');
    const [mileage, setMileage] = useState('12');
    const [petrol, setPetrol] = useState('346');
    const [traffic, setTraffic] = useState('Normal');
    const [budget, setBudget] = useState('');
    const [food, setFood] = useState('1500');
    const [roundTrip, setRoundTrip] = useState(true);
    const [homeCity, setHomeCity] = useState('');
    const [errors, setErrors] = useState({});

    // Selecting a different home city from Home's destination tiles.
    const [lastParam, setLastParam] = useState(params.city);
    if (params.city !== lastParam) {
        setLastParam(params.city);
        const match = CITIES.find((c) => cityName(c) === params.city);
        if (match) setCity(match);
    }

    function pickVehicle(v) {
        setVehicle(v);
        setMileage(String(VEHICLES[v]));
    }

    function validate() {
        const nextErrors = validateTrip({
            startDate,
            days,
            hours,
            mileage,
            petrol,
            budget,
            food,
            roundTrip,
            homeCity,
        });
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    }

    const hasErrors = Object.keys(errors).length > 0;

    function next() {
        if (!validate()) return;
        router.push({
            pathname: routes.attractions,
            params: toAttractionParams({
                city,
                startDate,
                days,
                startTime,
                hours,
                vehicle,
                mileage,
                petrol,
                traffic,
                budget,
                food,
                roundTrip,
                homeCity,
            }),
        });
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ScreenHeader title="New Trip" sub="Destination & schedule" />
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <Section title="Destination & Schedule">
                    <SelectField label="City or Tourist Area" value={city} options={CITIES} onChange={setCity} />
                    <View style={styles.cols}>
                        <View style={{ flex: 1 }}>
                            <DateField
                                label="Start Date"
                                value={startDate}
                                onChange={setStartDate}
                                placeholder="Pick a date"
                                error={errors.startDate}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Field
                                label="Number of Days"
                                value={days}
                                onChangeText={setDays}
                                keyboardType="number-pad"
                                error={errors.days}
                            />
                        </View>
                    </View>
                    <View style={styles.cols}>
                        <View style={{ flex: 1 }}>
                            <Field label="Daily Start Time" value={startTime} onChangeText={setStartTime} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Field
                                label="Hours / Day"
                                value={hours}
                                onChangeText={setHours}
                                keyboardType="number-pad"
                                error={errors.hours}
                            />
                        </View>
                    </View>
                </Section>

                <Section title="Vehicle & Petrol">
                    <View style={styles.wrap}>
                        {Object.keys(VEHICLES).map((v) => (
                            <Pill key={v} label={v} active={vehicle === v} onPress={() => pickVehicle(v)} />
                        ))}
                    </View>
                    <View style={styles.cols}>
                        <View style={{ flex: 1 }}>
                            <Field
                                label="Mileage (km/L)"
                                value={mileage}
                                onChangeText={setMileage}
                                keyboardType="decimal-pad"
                                mono
                                error={errors.mileage}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Field
                                label="Petrol (Rs/L)"
                                value={petrol}
                                onChangeText={setPetrol}
                                keyboardType="decimal-pad"
                                mono
                                error={errors.petrol}
                            />
                        </View>
                    </View>
                </Section>

                <Section title="Traffic Setting">
                    <View style={styles.wrap}>
                        {TRAFFIC.map((t) => (
                            <Pill key={t} label={t} active={traffic === t} onPress={() => setTraffic(t)} />
                        ))}
                    </View>
                </Section>

                <Section title="Budget in Rupees">
                    <Field
                        label="Total Budget (Rs)"
                        value={budget}
                        onChangeText={setBudget}
                        keyboardType="number-pad"
                        placeholder="e.g. 18500"
                        mono
                        error={errors.budget}
                    />
                    <Field
                        label="Food / Day (Rs)"
                        value={food}
                        onChangeText={setFood}
                        keyboardType="number-pad"
                        mono
                        error={errors.food}
                    />
                    <Tap onPress={() => setRoundTrip(!roundTrip)} style={styles.checkRow}>
                        <Checkbox checked={roundTrip} onChange={setRoundTrip} />
                        <T v="bodyLg">Include round trip from home city</T>
                    </Tap>
                    {roundTrip && (
                        <Field
                            label="Home City"
                            value={homeCity}
                            onChangeText={setHomeCity}
                            placeholder="e.g. Lahore"
                            autoCapitalize="words"
                            error={errors.homeCity}
                        />
                    )}
                </Section>

            </ScrollView>

            <View style={styles.cta}>
                {hasErrors && (
                    <T v="label" color={colors.over} style={{ flex: 1 }}>
                        Please fix the highlighted fields.
                    </T>
                )}
                <AccentButton title="Find Attractions" icon="arrow-forward" onPress={next} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    content: { padding: 16, paddingBottom: 24, gap: 24 },
    cta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.surfaceCard,
        borderTopWidth: 1,
        borderTopColor: colors.line,
    },
    cols: { flexDirection: 'row', gap: 12 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
});
