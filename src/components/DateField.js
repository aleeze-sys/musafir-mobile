import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors, fonts, radius } from '@/constants/theme';

import { T, Tap } from './ui';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const formatDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

function parseDate(text) {
    const m = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/.exec(text ?? '');
    if (!m) return null;
    const month = MONTHS.indexOf(m[2]);
    return month < 0 ? null : new Date(Number(m[3]), month, Number(m[1]));
}

// Date picker with a calendar sheet. Value is a string like "14 Dec 2026".
export default function DateField({ label, value, onChange, error, placeholder = 'Select a date' }) {
    const today = startOfDay(new Date());
    const selected = parseDate(value);

    const [open, setOpen] = useState(false);
    const [view, setView] = useState(() => {
        const base = selected ?? today;
        return new Date(base.getFullYear(), base.getMonth(), 1);
    });

    function show() {
        const base = parseDate(value) ?? today;
        setView(new Date(base.getFullYear(), base.getMonth(), 1));
        setOpen(true);
    }

    function shiftMonth(delta) {
        setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1));
    }

    const firstWeekday = view.getDay();
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells = [
        ...Array(firstWeekday).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
    ];
    const atCurrentMonth =
        view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth();

    return (
        <View style={{ gap: 6 }}>
            <T v="label">{label}</T>
            <Tap onPress={show} label={label} style={[styles.input, open && { borderColor: colors.accent }]}>
                <T v="bodyLg" color={value ? colors.ink : colors.inkMuted} style={{ flex: 1 }} numberOfLines={1}>
                    {value || placeholder}
                </T>
                <MaterialIcons name="calendar-today" size={18} color={colors.accent} />
            </Tap>
            {!!error && (
                <T v="label" color={colors.over} style={{ paddingHorizontal: 8 }}>
                    {error}
                </T>
            )}

            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <Pressable style={styles.scrim} onPress={() => setOpen(false)}>
                    <Pressable style={styles.sheet} onPress={() => {}}>
                        <View style={styles.monthRow}>
                            <Tap
                                onPress={() => shiftMonth(-1)}
                                disabled={atCurrentMonth}
                                label="Previous month"
                                style={[styles.nav, atCurrentMonth && { opacity: 0.3 }]}
                            >
                                <MaterialIcons name="chevron-left" size={24} color={colors.ink} />
                            </Tap>
                            <T v="title">
                                {FULL_MONTHS[view.getMonth()]} {view.getFullYear()}
                            </T>
                            <Tap onPress={() => shiftMonth(1)} label="Next month" style={styles.nav}>
                                <MaterialIcons name="chevron-right" size={24} color={colors.ink} />
                            </Tap>
                        </View>

                        <View style={styles.grid}>
                            {WEEKDAYS.map((w, i) => (
                                <View key={`w${i}`} style={styles.cell}>
                                    <T v="label" color={colors.inkMuted}>
                                        {w}
                                    </T>
                                </View>
                            ))}
                            {cells.map((d, i) => {
                                if (!d) return <View key={`e${i}`} style={styles.cell} />;
                                const past = d < today;
                                const isSel = selected && d.getTime() === selected.getTime();
                                const isToday = d.getTime() === today.getTime();
                                return (
                                    <View key={d.getTime()} style={styles.cell}>
                                        <Tap
                                            disabled={past}
                                            label={formatDate(d)}
                                            onPress={() => {
                                                onChange(formatDate(d));
                                                setOpen(false);
                                            }}
                                            style={[
                                                styles.day,
                                                isSel && { backgroundColor: colors.accent },
                                                !isSel && isToday && { borderWidth: 1, borderColor: colors.accent },
                                            ]}
                                        >
                                            <T
                                                v="body"
                                                color={isSel ? colors.white : past ? colors.line : colors.ink}
                                                style={isSel ? { fontFamily: fonts.bodySemi } : null}
                                            >
                                                {d.getDate()}
                                            </T>
                                        </Tap>
                                    </View>
                                );
                            })}
                        </View>

                        <Tap onPress={() => setOpen(false)} label="Cancel" style={styles.cancel}>
                            <T v="bodyLg" color={colors.inkMuted}>
                                Cancel
                            </T>
                        </Tap>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    input: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: colors.line,
        backgroundColor: colors.white,
        borderRadius: radius.full,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    sheet: {
        backgroundColor: colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        paddingBottom: 28,
    },
    monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
    nav: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surfaceLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    grid: { flexDirection: 'row', flexWrap: 'wrap' },
    cell: { width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
    day: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    cancel: { alignItems: 'center', paddingTop: 14 },
});
