import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { useApp } from '../src/state/AppState';
import { colors, font, spacing } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { Button, CircleButton } from '../src/components/ui';

/**
 * Identity verification — built to the approved Figma frame `04-verify`
 * (390x844): a back button with an inline header title, a pale teal shield
 * medallion, the serif headline, two lines of body copy, three numbered steps,
 * a teal CTA and a reassurance caption.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToHero: 70,
  hero: 108,
  heroToTitle: 36,
  titleToBody: 4,
  bodyToSteps: 38,
  stepPitch: 48,
  stepsToButton: 98,
  buttonToCaption: 17,
};

function ShieldMedallion({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 108 108">
      <Circle cx={54} cy={54} r={54} fill={colors.tealSoft} />
      <Path
        d="M54 34 L70 40 V55 C70 66 54 74 54 74 C54 74 38 66 38 55 V40 Z"
        fill="none"
        stroke={colors.tealDeep}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const steps = [
  'Photo of your ID or passport',
  'A quick selfie',
  'Review within 24h',
];

export default function Verify() {
  const router = useRouter();
  const { t, verification, setVerification } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();
  const [step, setStep] = useState(verification === 'verified' ? 3 : verification === 'pending' ? 2 : 0);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const done = verification === 'verified' || step >= 3;

  const advance = () => {
    if (step >= 2) {
      setVerification('pending');
      setStep(3);
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top, v(REF.headerTop)),
          paddingBottom: insets.bottom + v(spacing.xxl),
          paddingHorizontal: gutter,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
          <Text style={styles.headerTitle}>Identity verification</Text>
          {/* Balances the back button so the title stays optically centred. */}
          <View style={{ width: 46 }} />
        </View>

        <View style={{ alignSelf: 'center', marginTop: v(REF.headerToHero) }}>
          <ShieldMedallion size={hero(REF.hero)} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.heroToTitle) }]}>
          {verification === 'verified' ? 'You’re verified!' : 'Earn the trusted badge'}
        </Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          {verification === 'verified'
            ? 'Your badge is visible on your profile and posts, so members know they’re talking to a real person.'
            : 'Verified members get more replies and can organize official events and fundraisers.'}
        </Text>

        <View style={{ marginTop: v(REF.bodyToSteps), gap: v(REF.stepPitch - 28) }}>
          {steps.map((label, i) => {
            const complete = done || step > i;
            return (
              <View key={label} style={styles.stepRow}>
                <View style={[styles.stepBadge, complete && { backgroundColor: colors.green }]}>
                  <Text style={styles.stepNum}>{i + 1}</Text>
                </View>
                <Text style={styles.stepLabel}>{label}</Text>
              </View>
            );
          })}
        </View>

        <View style={{ height: v(REF.stepsToButton - 28) }} />

        {verification === 'pending' && step >= 3 ? (
          <Button label="In review — we’ll notify you" variant="secondary" disabled onPress={() => {}} />
        ) : verification === 'verified' ? (
          <Button label="Back to profile" onPress={() => router.back()} />
        ) : (
          <Button
            label={step === 0 ? 'Start verification' : step === 1 ? 'Continue — quick selfie' : 'Send for review'}
            onPress={advance}
          />
        )}

        <Text style={[styles.caption, { marginTop: v(REF.buttonToCaption) }]}>
          Your documents are encrypted and never shared.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontFamily: font.semibold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.ink,
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.ink,
    textAlign: 'center',
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    flexShrink: 0,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    fontFamily: font.semibold,
    fontSize: 13,
    color: colors.white,
  },
  stepLabel: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.ink,
  },
  caption: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.faint,
    textAlign: 'center',
  },
});
