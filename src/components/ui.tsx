import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors, font, layout, radius, shadow, spacing, type } from '../theme/tokens';
import { useResponsive } from '../theme/responsive';
import { Icon, type IconName } from './Icon';

// ---------------------------------------------------------------------------
// Screen scaffold
// ---------------------------------------------------------------------------

export function Screen({
  children,
  scroll = true,
  background = colors.cream,
  padded = true,
  bottomSpace = 32,
  style,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  background?: string;
  padded?: boolean;
  bottomSpace?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  const { gutter } = useResponsive();
  const pad = padded ? { paddingHorizontal: gutter } : null;
  if (!scroll) {
    return (
      <View style={[{ flex: 1, backgroundColor: background, paddingTop: insets.top }, pad, style]}>
        {children}
      </View>
    );
  }
  return (
    <View style={{ flex: 1, backgroundColor: background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[{ paddingTop: insets.top + 8, paddingBottom: bottomSpace }, pad, style]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}

export function HeaderBar({
  title,
  onDark = false,
  right,
  transparent = false,
}: {
  title?: string;
  onDark?: boolean;
  right?: React.ReactNode;
  transparent?: boolean;
}) {
  const router = useRouter();
  const fg = onDark ? colors.onDark : colors.ink;
  return (
    <View style={[styles.headerBar, transparent && { backgroundColor: 'transparent' }]}>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        style={[styles.iconButton, { backgroundColor: onDark ? 'rgba(255,247,232,0.14)' : colors.white }]}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Icon name="arrowLeft" size={20} color={fg} />
      </Pressable>
      {title ? (
        <Text style={[type.subheading, { color: fg, flex: 1, textAlign: 'center' }]} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      {right ?? <View style={{ width: layout.touch }} />}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Buttons
// ---------------------------------------------------------------------------

type ButtonVariant = 'primary' | 'coral' | 'secondary' | 'ghost' | 'dark' | 'gradient' | 'outlineDark' | 'success';

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  disabled,
  small,
  fluid,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  iconRight?: IconName;
  disabled?: boolean;
  small?: boolean;
  /**
   * For buttons that share a row with others: trades the generous pill padding
   * for label space so the label is never truncated on a narrow phone.
   */
  fluid?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const height = small ? 44 : layout.buttonHeight;
  const scale = useRef(new Animated.Value(1)).current;
  const animate = (to: number) =>
    Animated.spring(scale, { toValue: to, useNativeDriver: true, speed: 40, bounciness: 6 }).start();

  const palette: Record<ButtonVariant, { bg: string; fg: string; border?: string }> = {
    primary: { bg: colors.teal, fg: colors.white },
    coral: { bg: colors.coral, fg: colors.white },
    secondary: { bg: colors.white, fg: colors.ink, border: colors.line },
    ghost: { bg: 'transparent', fg: colors.blue },
    dark: { bg: colors.navy, fg: colors.onDark },
    gradient: { bg: 'transparent', fg: colors.white },
    outlineDark: { bg: 'rgba(255,247,232,0.1)', fg: colors.onDark, border: 'rgba(255,247,232,0.35)' },
    success: { bg: colors.green, fg: colors.white },
  };
  const p = palette[variant];

  const inner = (
    <View style={[styles.buttonInner, { height }, fluid && { paddingHorizontal: spacing.md }]}>
      {icon && <Icon name={icon} size={small ? 17 : 19} color={p.fg} />}
      <Text
        style={{
          fontFamily: font.semibold,
          fontSize: small ? 14 : 16,
          color: p.fg,
          flexShrink: 1,
        }}
        numberOfLines={1}
      >
        {label}
      </Text>
      {iconRight && <Icon name={iconRight} size={small ? 17 : 19} color={p.fg} />}
    </View>
  );

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => [
          styles.button,
          { height, backgroundColor: p.bg, opacity: disabled ? 0.45 : pressed ? 0.92 : 1 },
          p.border ? { borderWidth: 1.4, borderColor: p.border } : null,
        ]}
      >
        {variant === 'gradient' ? (
          <LinearGradient
            colors={[colors.coral, colors.pink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFill, { borderRadius: radius.pill }]}
          />
        ) : null}
        {inner}
      </Pressable>
    </Animated.View>
  );
}

export function CircleButton({
  icon,
  onPress,
  size = 44,
  bg = colors.white,
  color = colors.ink,
  label,
  style,
}: {
  icon: IconName;
  onPress?: () => void;
  size?: number;
  bg?: string;
  color?: string;
  label?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label ?? icon}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderWidth: bg === colors.white ? 1 : 0,
          borderColor: colors.border,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <Icon name={icon} size={Math.round(size * 0.45)} color={color} />
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Form fields
// ---------------------------------------------------------------------------

export function Field({
  label,
  optional,
  multiline,
  style,
  ...inputProps
}: TextInputProps & { label?: string; optional?: boolean; style?: StyleProp<ViewStyle> }) {
  const [focused, setFocused] = useState(false);
  const { v, compact } = useResponsive();
  return (
    <View style={[{ marginBottom: v(spacing.lg) }, style]}>
      {label ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 7 }}>
          <Text style={type.overline}>{label}</Text>
          {optional && <Text style={[type.caption, { marginLeft: 6, color: colors.faint }]}>optional</Text>}
        </View>
      ) : null}
      <TextInput
        placeholderTextColor={colors.faint}
        {...inputProps}
        multiline={multiline}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          multiline && { height: compact ? 88 : 108, paddingTop: 14, textAlignVertical: 'top' },
          focused && { borderColor: colors.teal },
        ]}
      />
    </View>
  );
}

export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: value ? 1 : 0, duration: 160, easing: Easing.out(Easing.quad), useNativeDriver: false }).start();
  }, [value, anim]);
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      style={{ width: 52, height: 32, justifyContent: 'center' }}
    >
      <Animated.View
        style={{
          width: 52,
          height: 30,
          borderRadius: 15,
          backgroundColor: anim.interpolate({ inputRange: [0, 1], outputRange: [colors.lineStrong, colors.teal] }),
          justifyContent: 'center',
        }}
      >
        <Animated.View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: colors.white,
            transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [3, 25] }) }],
            ...shadow.card,
          }}
        />
      </Animated.View>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Chips & badges
// ---------------------------------------------------------------------------

export function ChipRow({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={style} contentContainerStyle={{ gap: 8, paddingRight: spacing.xl }}>
      {children}
    </ScrollView>
  );
}

export function Chip({
  label,
  selected,
  onPress,
  icon,
  small,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  small?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={({ pressed }) => [
        styles.chip,
        small && { paddingVertical: 6, paddingHorizontal: 12 },
        selected ? { backgroundColor: colors.coral, borderColor: colors.coral } : null,
        pressed && { opacity: 0.85 },
      ]}
    >
      {icon && <Icon name={icon} size={14} color={selected ? colors.white : colors.muted} />}
      <Text
        style={{
          fontFamily: font.medium,
          fontSize: small ? 12.5 : 13.5,
          color: selected ? colors.white : colors.ink,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export type BadgeKind = 'offer' | 'request' | 'verified' | 'official' | 'free' | 'anonymous' | 'neutral' | 'urgent';

export function Badge({ kind, label }: { kind: BadgeKind; label?: string }) {
  const map: Record<BadgeKind, { bg: string; fg: string; icon?: IconName; text: string }> = {
    offer: { bg: colors.tealSoft, fg: colors.tealDeep, text: 'OFFER' },
    request: { bg: colors.blueSoft, fg: colors.blue, text: 'REQUEST' },
    verified: { bg: colors.greenSoft, fg: colors.green, icon: 'shieldCheck', text: 'Verified' },
    official: { bg: colors.navy, fg: colors.onDark, icon: 'checkCircle', text: 'Official' },
    free: { bg: colors.greenSoft, fg: colors.green, text: 'Free' },
    anonymous: { bg: colors.sand, fg: colors.muted, icon: 'eye', text: 'Anonymous' },
    neutral: { bg: colors.sand, fg: colors.ink, text: '' },
    urgent: { bg: colors.coralSoft, fg: colors.coralDeep, text: 'Urgent' },
  };
  const m = map[kind];
  return (
    <View style={[styles.badge, { backgroundColor: m.bg }]}>
      {m.icon && <Icon name={m.icon} size={12} color={m.fg} />}
      <Text style={{ fontFamily: font.semibold, fontSize: 11, color: m.fg, letterSpacing: 0.4 }}>
        {label ?? m.text}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------

export function Avatar({
  initial,
  color,
  size = 44,
  verified,
}: {
  initial: string;
  color: string;
  size?: number;
  verified?: boolean;
}) {
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontFamily: font.serif, fontSize: size * 0.42, color: colors.white }}>{initial}</Text>
      </View>
      {verified && (
        <View
          style={{
            position: 'absolute',
            right: -2,
            bottom: -2,
            width: size * 0.38,
            height: size * 0.38,
            borderRadius: size * 0.19,
            backgroundColor: colors.green,
            borderWidth: 2,
            borderColor: colors.cream,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="check" size={size * 0.2} color={colors.white} strokeWidth={3} />
        </View>
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Section header
// ---------------------------------------------------------------------------

export function SectionHeader({
  title,
  overline,
  actionLabel,
  onAction,
  style,
}: {
  title: string;
  overline?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.md }, style]}>
      <View style={{ flex: 1 }}>
        {overline ? <Text style={[type.overline, { marginBottom: 3, color: colors.coral }]}>{overline}</Text> : null}
        <Text style={type.heading}>{title}</Text>
      </View>
      {actionLabel ? (
        <Pressable onPress={onAction} accessibilityRole="button" hitSlop={10}>
          <Text style={{ fontFamily: font.semibold, fontSize: 13.5, color: colors.blue }}>{actionLabel} →</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

export function Card({
  children,
  onPress,
  style,
  padded = true,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}) {
  const body = (
    <View style={[styles.card, padded && { padding: spacing.lg }, style]}>{children}</View>
  );
  if (!onPress) return body;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.93, transform: [{ scale: 0.995 }] }]}>
      {body}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Progress bar (animated)
// ---------------------------------------------------------------------------

export function ProgressBar({ value, color = colors.coral, height = 8 }: { value: number; color?: string; height?: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [value, anim]);
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: colors.sand, overflow: 'hidden' }}>
      <Animated.View
        style={{
          height,
          borderRadius: height / 2,
          backgroundColor: color,
          width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
        }}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Bottom sheet
// ---------------------------------------------------------------------------

export function BottomSheet({
  visible,
  onClose,
  children,
  title,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}) {
  const slide = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(slide, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    } else {
      Animated.timing(slide, { toValue: 0, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() =>
        setMounted(false),
      );
    }
  }, [visible, slide]);

  if (!mounted) return null;

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(16,26,38,0.5)', opacity: slide }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close sheet" />
      </Animated.View>
      <View style={{ flex: 1, justifyContent: 'flex-end' }} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [
                { translateY: slide.interpolate({ inputRange: [0, 1], outputRange: [420, 0] }) },
              ],
            },
          ]}
        >
          <View style={styles.sheetHandle} />
          {title ? <Text style={[type.title, { marginBottom: spacing.lg }]}>{title}</Text> : null}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

// ---------------------------------------------------------------------------
// Empty / loading / error states
// ---------------------------------------------------------------------------

export function EmptyState({
  icon = 'search',
  title,
  body,
  actionLabel,
  onAction,
}: {
  icon?: IconName;
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.stateWrap}>
      <View style={styles.stateIcon}>
        <Icon name={icon} size={30} color={colors.teal} />
      </View>
      <Text style={[type.heading, { textAlign: 'center', marginBottom: 6 }]}>{title}</Text>
      {body ? <Text style={[type.small, { textAlign: 'center', maxWidth: 280 }]}>{body}</Text> : null}
      {actionLabel ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" small style={{ marginTop: spacing.xl, alignSelf: 'center', minWidth: 180 }} />
      ) : null}
    </View>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      icon="alert"
      title="Something went wrong"
      body="We couldn’t load this right now. Check your connection and try again."
      actionLabel="Try again"
      onAction={onRetry}
    />
  );
}

export function Skeleton({ height = 84, style }: { height?: number; style?: StyleProp<ViewStyle> }) {
  const pulse = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 650, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.5, duration: 650, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return (
    <Animated.View
      style={[{ height, borderRadius: radius.lg, backgroundColor: colors.sand, opacity: pulse, marginBottom: spacing.md }, style]}
    />
  );
}

export function LoadingList({ rows = 3 }: { rows?: number }) {
  return (
    <View>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} height={i === 0 ? 180 : 96} />
      ))}
      <View style={{ alignItems: 'center', marginTop: spacing.md }}>
        <ActivityIndicator color={colors.teal} />
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Row (profile menu style)
// ---------------------------------------------------------------------------

export function Row({
  icon,
  label,
  value,
  onPress,
  danger,
  right,
}: {
  icon: IconName;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  right?: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.cream }]}
    >
      <View style={styles.rowIcon}>
        <Icon name={icon} size={18} color={danger ? colors.danger : colors.blue} />
      </View>
      <Text style={[type.bodyMedium, { flex: 1, color: danger ? colors.danger : colors.ink }]}>{label}</Text>
      {value ? <Text style={[type.smallMedium, { marginRight: 6 }]}>{value}</Text> : null}
      {right ?? <Icon name="chevronRight" size={18} color={colors.faint} />}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  iconButton: {
    width: layout.touch,
    height: layout.touch,
    borderRadius: layout.touch / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    borderRadius: radius.pill,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingHorizontal: spacing.xxl,
  },
  input: {
    height: 52,
    // On web an <input> carries an intrinsic size-based min-width, which stops
    // it shrinking inside a flex row and pushes it off narrow screens.
    minWidth: 0,
    width: '100%',
    maxWidth: '100%',
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: spacing.lg,
    fontFamily: font.regular,
    fontSize: 15,
    color: colors.ink,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.card,
    overflow: 'hidden',
  },
  sheet: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: spacing.xl,
    paddingTop: 10,
    paddingBottom: 34,
    maxWidth: layout.maxWidth,
    width: '100%',
    alignSelf: 'center',
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.lineStrong,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  stateWrap: {
    alignItems: 'center',
    paddingVertical: spacing.huge,
  },
  stateIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 13,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
