import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, CircleButton } from '../src/components/ui';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * OTP — built to the approved Figma frame `06-otp` (390x844): back button,
 * serif headline, the destination number, six code cells (the focused one
 * outlined teal), the resend timer and a coral Verify CTA.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToTitle: 40,
  titleToBody: 16,
  bodyToCells: 60,
  cellHeight: 53,
  cellGap: 10,
  cellsToTimer: 41,
  timerToButton: 47,
};

export default function Otp() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(24);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const digits = code.padEnd(6).slice(0, 6).split('');
  const complete = code.length === 6;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.cream }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Scrollable so the keyboard can never bury the Verify button; it only
          actually scrolls when the viewport is too short to hold the screen. */}
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top, v(REF.headerTop)),
          paddingBottom: insets.bottom + v(spacing.xxl),
          paddingHorizontal: gutter,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignSelf: 'flex-start' }}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.headerToTitle) }]}>Enter the code</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          We sent a 6-digit code to {phone ?? '+33 6 12 34 56 78'}
        </Text>

        <Pressable
          onPress={() => inputRef.current?.focus()}
          accessibilityLabel="6-digit code"
          accessibilityRole="button"
          style={{ marginTop: v(REF.bodyToCells) }}
        >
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
          onChangeText={(v2) => setCode(v2.replace(/\D/g, '').slice(0, 6))}
          keyboardType="number-pad"
          autoFocus
          maxLength={6}
          style={styles.hiddenInput}
        />

        {seconds > 0 ? (
          <Text style={[styles.timer, { marginTop: v(REF.cellsToTimer) }]}>
            Resend code in 0:{String(seconds).padStart(2, '0')}
          </Text>
        ) : (
          <Pressable
            onPress={() => setSeconds(24)}
            accessibilityRole="button"
            hitSlop={8}
            style={{ marginTop: v(REF.cellsToTimer), alignSelf: 'center' }}
          >
            <Text style={[styles.timer, { color: colors.blue, fontFamily: font.semibold }]}>{t.resend}</Text>
          </Pressable>
        )}

        <Button
          label="Verify"
          variant="coral"
          disabled={!complete}
          onPress={() => router.push('/location-setup')}
          style={{ marginTop: v(REF.timerToButton) }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: font.serifBold,
    fontSize: 27,
    lineHeight: 33,
    color: colors.ink,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.muted,
  },
  cells: {
    flexDirection: 'row',
    gap: REF.cellGap,
  },
  cell: {
    // The six cells share the row rather than using a fixed width, so they
    // stay evenly spaced from 320 px up without ever leaving the gutters.
    flex: 1,
    minWidth: 0,
    height: REF.cellHeight,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellActive: {
    borderColor: colors.teal,
    borderWidth: 2,
  },
  cellText: {
    fontFamily: font.serifBold,
    fontSize: 24,
    color: colors.ink,
  },
  timer: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.muted,
    textAlign: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    height: 1,
    width: 1,
  },
});
