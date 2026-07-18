import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderBar, Button } from '../src/components/ui';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';

export default function Otp() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(30);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const digits = code.padEnd(6).slice(0, 6).split('');
  const complete = code.length === 6;

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream, paddingTop: insets.top + 8, paddingHorizontal: spacing.xl }}>
      <HeaderBar />
      <Text style={[type.display, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>{t.otpTitle}</Text>
      <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xxxl }]}>
        {t.otpBody} <Text style={{ fontFamily: font.semibold, color: colors.ink }}>{phone ?? '+33 6 45 12 88 30'}</Text>
      </Text>

      <Pressable onPress={() => inputRef.current?.focus()} accessibilityLabel="6-digit code" accessibilityRole="button">
        <View style={styles.cells}>
          {digits.map((d, i) => (
            <View key={i} style={[styles.cell, i === code.length && styles.cellActive]}>
              <Text style={styles.cellText}>{d.trim()}</Text>
            </View>
          ))}
        </View>
      </Pressable>
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))}
        keyboardType="number-pad"
        autoFocus
        maxLength={6}
        style={styles.hiddenInput}
      />

      <Button
        label={t.continue}
        variant="dark"
        disabled={!complete}
        onPress={() => router.push('/location-setup')}
        style={{ marginTop: spacing.xxl }}
      />

      <View style={{ alignItems: 'center', marginTop: spacing.xxl, gap: spacing.md }}>
        {seconds > 0 ? (
          <Text style={type.small}>
            {t.resendIn} <Text style={{ fontFamily: font.semibold, color: colors.ink }}>0:{String(seconds).padStart(2, '0')}</Text>
          </Text>
        ) : (
          <Pressable onPress={() => setSeconds(30)} accessibilityRole="button" hitSlop={8}>
            <Text style={[type.smallMedium, { color: colors.blue }]}>{t.resend}</Text>
          </Pressable>
        )}
        <Pressable onPress={() => router.back()} accessibilityRole="button" hitSlop={8}>
          <Text style={[type.smallMedium, { color: colors.blue }]}>{t.changeNumber}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cells: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  cell: {
    flex: 1,
    maxWidth: 54,
    height: 60,
    borderRadius: radius.md,
    borderWidth: 1.6,
    borderColor: colors.line,
    backgroundColor: colors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellActive: {
    borderColor: colors.teal,
  },
  cellText: {
    fontFamily: font.serif,
    fontSize: 24,
    color: colors.ink,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    height: 1,
    width: 1,
  },
});
