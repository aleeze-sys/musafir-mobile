import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { routes } from '@/constants/routes';
import { colors, fonts, radius, type } from '@/constants/theme';
export function T({ v = 'body', color = colors.ink, style, children, numberOfLines, }) {
    return (<Text numberOfLines={numberOfLines} style={[type[v], { color }, style]}>
      {children}
    </Text>);
}

export function Tap({ onPress, style, children, disabled, label, }) {
    return (<Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={({ pressed }) => [style, pressed && { transform: [{ translateY: 1 }] }]}>
      {children}
    </Pressable>);
}

export function DarkButton({ title, onPress, style }) {
    return (<Tap onPress={onPress} style={[s.darkBtn, style]}>
      <T v="bodyLg" color={colors.white} style={{ fontFamily: fonts.bodySemi }}>
        {title}
      </T>
    </Tap>);
}
export function AccentButton({ title, onPress, icon, disabled, }) {
    return (<Tap onPress={onPress} disabled={disabled} style={[s.accentBtn, disabled && { backgroundColor: colors.surfaceLow }]}>
      {icon && <MaterialIcons name={icon} size={20} color={disabled ? colors.inkMuted : colors.white}/>}
      <T v="bodyLg" color={disabled ? colors.inkMuted : colors.white} style={{ fontFamily: fonts.bodySemi }}>
        {title}
      </T>
    </Tap>);
}
export function CircleIconButton({ icon, onPress, label }) {
    return (<Tap onPress={onPress} label={label} style={s.circleBtn}>
      <MaterialIcons name={icon} size={22} color={colors.ink}/>
    </Tap>);
}
export function BackButton({ label = 'Go back' }) {
    const router = useRouter();
    return (<CircleIconButton icon="chevron-left" label={label} onPress={() => (router.canGoBack() ? router.back() : router.replace(routes.tabs))}/>);
}
/* ---------- Chips / pills ---------- */
export function Pill({ label, active, onPress }) {
    return (<Tap onPress={onPress} style={[s.pill, { backgroundColor: active ? colors.navDark : colors.surfaceLow }]}>
      <T v="label" color={active ? colors.white : colors.inkMuted}>
        {label}
      </T>
    </Tap>);
}
export function Badge({ label, bg, fg }) {
    return (<View style={[s.badge, { backgroundColor: bg }]}>
      <T v="label" color={fg}>
        {label}
      </T>
    </View>);
}

export function BottomBar({ children }) {
    const insets = useSafeAreaInsets();
    return <View style={[s.dock, { paddingBottom: 14 + insets.bottom }]}>{children}</View>;
}

export function Field({ label, error, right, mono, ...props }) {
    const [focused, setFocused] = useState(false);
    return (<View style={{ gap: 6 }}>
      <T v="label">{label}</T>
      <View>
        <TextInput placeholderTextColor={colors.inkMuted} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} {...props} style={[
            s.input,
            mono ? type.monoLg : type.bodyLg,
            { color: colors.ink },
            focused && { borderColor: colors.accent },
            right ? { paddingRight: 48 } : null,
        ]}/>
        {right && <View style={s.inputRight}>{right}</View>}
      </View>
      {!!error && (<T v="label" color={colors.over} style={{ paddingHorizontal: 8 }}>
          {error}
        </T>)}
    </View>);
}
export function SelectField({ label, value, options, onChange, }) {
    const [open, setOpen] = useState(false);
    return (<View style={{ gap: 6 }}>
      <T v="label">{label}</T>
      <Tap onPress={() => setOpen(true)} style={[s.input, s.selectRow]}>
        <T v="bodyLg">{value}</T>
        <MaterialIcons name="expand-more" size={22} color={colors.inkMuted}/>
      </Tap>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={s.scrim} onPress={() => setOpen(false)}>
          <View style={s.sheet}>
            <T v="title" style={{ marginBottom: 8 }}>
              {label}
            </T>
            {options.map((o) => (<Tap key={o} onPress={() => {
                onChange(o);
                setOpen(false);
            }} style={s.option}>
                <T v="bodyLg" color={o === value ? colors.accent : colors.ink}>
                  {o}
                </T>
                {o === value && <MaterialIcons name="check" size={20} color={colors.accent}/>}
              </Tap>))}
          </View>
        </Pressable>
      </Modal>
    </View>);
}
export function Checkbox({ checked, onChange }) {
    return (<Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={() => onChange(!checked)} style={[s.checkbox, checked && { backgroundColor: colors.accent, borderColor: colors.accent }]}>
      {checked && <MaterialIcons name="check" size={16} color={colors.white}/>}
    </Pressable>);
}
export function Radio({ label, checked, onPress }) {
    return (<Pressable accessibilityRole="radio" accessibilityState={{ checked }} onPress={onPress} style={s.radioRow}>
      <View style={[s.radio, checked && { borderColor: colors.accent }]}>
        {checked && <View style={s.radioDot}/>}
      </View>
      <T v="bodyLg">{label}</T>
    </Pressable>);
}
const s = StyleSheet.create({
    darkBtn: {
        backgroundColor: colors.navDark,
        borderRadius: radius.full,
        paddingVertical: 14,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    accentBtn: {
        backgroundColor: colors.accent,
        borderRadius: radius.full,
        paddingVertical: 12,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    circleBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surfaceLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pill: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: radius.full },
    badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: radius.full, alignSelf: 'flex-start' },
    dock: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.navDark,
        paddingHorizontal: 20,
        paddingTop: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.line,
        backgroundColor: colors.white,
        borderRadius: radius.full,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    inputRight: { position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' },
    selectRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    sheet: { backgroundColor: colors.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 32 },
    option: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 5,
        borderWidth: 1.5,
        borderColor: colors.line,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
    },
    radioRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: colors.line,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent },
});
