import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { T, Tap } from '@/components/ui';
import { colors, fonts, radius } from '@/constants/theme';

// Works on iOS, Android and web (Alert.alert does not show buttons on web).
export default function ConfirmDialog({
    visible,
    title,
    message,
    confirmLabel = 'Delete',
    onConfirm,
    onCancel,
}) {
    return (
        <Modal visible={visible} transparent animationType="none" onRequestClose={onCancel}>
            <Pressable style={styles.backdrop} onPress={onCancel}>
                <Pressable style={styles.card} onPress={() => {}}>
                    <T v="heading">{title}</T>
                    {!!message && (
                        <T v="body" color={colors.inkMuted}>
                            {message}
                        </T>
                    )}
                    <View style={styles.row}>
                        <Tap onPress={onCancel} label="Cancel" style={[styles.btn, styles.cancel]}>
                            <T v="bodyLg" style={{ fontFamily: fonts.bodySemi }}>
                                Cancel
                            </T>
                        </Tap>
                        <Tap onPress={onConfirm} label={confirmLabel} style={[styles.btn, styles.danger]}>
                            <T v="bodyLg" color={colors.white} style={{ fontFamily: fonts.bodySemi }}>
                                {confirmLabel}
                            </T>
                        </Tap>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    card: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: colors.surfaceCard,
        borderRadius: radius.xl,
        padding: 20,
        gap: 10,
    },
    row: { flexDirection: 'row', gap: 10, marginTop: 10 },
    btn: { flex: 1, paddingVertical: 12, borderRadius: radius.full, alignItems: 'center' },
    cancel: { backgroundColor: colors.surfaceLow },
    danger: { backgroundColor: colors.over },
});
