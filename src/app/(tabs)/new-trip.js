import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { T } from '../../components/ui';
import { colors } from '../../constants/theme';

// Placeholder — real New Trip form comes next.
export default function NewTripScreen() {
    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <T v="heading" style={{ padding: 16 }}>New Trip</T>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
});
