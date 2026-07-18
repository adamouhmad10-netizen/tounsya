import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { useApp } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';
import { Icon } from '../src/components/Icon';
import { Button, Card, HeaderBar, Screen } from '../src/components/ui';

function ShieldHero() {
  return (
    <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
      <Svg width={130} height={130} viewBox="0 0 130 130">
        <Circle cx="65" cy="65" r="58" fill={colors.tealSoft} />
        <Path d="M65 22 L98 34 V62 C98 88 65 106 65 106 C65 106 32 88 32 62 V34 Z" fill={colors.teal} />
        <Path d="M52 63 L61 72 L79 52" stroke={colors.white} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

const steps = [
  { n: 1, title: 'Photo of your ID', hint: 'Passport or CIN — no screenshots', icon: 'camera' as const },
  { n: 2, title: 'Quick selfie', hint: 'Just to match the photo', icon: 'user' as const },
  { n: 3, title: 'Human review', hint: 'Under 24 hours, then your badge', icon: 'shieldCheck' as const },
];

export default function Verify() {
  const router = useRouter();
  const { verification, setVerification } = useApp();
  const [step, setStep] = useState(verification === 'verified' ? 3 : verification === 'pending' ? 2 : 0);

  const advance = () => {
    if (step >= 2) {
      setVerification('pending');
      setStep(3);
    } else {
      setStep((s) => s + 1);
    }
  };

  const done = verification === 'verified' || step >= 3;

  return (
    <Screen bottomSpace={44}>
      <HeaderBar />
      <ShieldHero />
      <Text style={[type.overline, { textAlign: 'center', color: colors.teal }]}>TRUST & SAFETY</Text>
      <Text style={[type.display, { textAlign: 'center', marginTop: 6, marginBottom: spacing.sm }]}>
        {verification === 'verified' ? 'You’re verified!' : 'Verify your identity'}
      </Text>
      <Text style={[type.body, { color: colors.muted, textAlign: 'center', marginBottom: spacing.xxl, alignSelf: 'center', maxWidth: 300 }]}>
        {verification === 'verified'
          ? 'Your badge is visible on your profile and posts. Members know they’re talking to a real person.'
          : 'Add the badge so people know they’re talking to a real person. It takes two minutes.'}
      </Text>

      <Card padded={false} style={{ marginBottom: spacing.xl }}>
        {steps.map((s, i) => {
          const complete = done || step > i;
          const active = !done && step === i;
          return (
            <View key={s.n} style={[styles.stepRow, i > 0 && { borderTopWidth: 1, borderColor: colors.line }]}>
              <View style={[styles.stepIcon, complete && { backgroundColor: colors.greenSoft }, active && { backgroundColor: colors.tealSoft }]}>
                {complete ? (
                  <Icon name="check" size={16} color={colors.green} strokeWidth={2.6} />
                ) : (
                  <Text style={[styles.stepNum, active && { color: colors.tealDeep }]}>{s.n}</Text>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{s.title}</Text>
                <Text style={type.caption}>{s.hint}</Text>
              </View>
              {complete && <Text style={[type.caption, { color: colors.green, fontFamily: font.semibold }]}>Done</Text>}
              {active && <Icon name={s.icon} size={18} color={colors.teal} />}
            </View>
          );
        })}
      </Card>

      <View style={styles.privacyNote}>
        <Icon name="lock" size={14} color={colors.muted} />
        <Text style={[type.caption, { flex: 1, lineHeight: 16 }]}>
          Documents are encrypted and never shown to other members. They are deleted after review.
        </Text>
      </View>

      {verification === 'pending' && step >= 3 ? (
        <View style={styles.pendingBox}>
          <Icon name="clock" size={17} color={colors.amber} />
          <Text style={[type.smallMedium, { flex: 1, color: colors.ink }]}>
            In review — we’ll notify you within 24 hours.
          </Text>
        </View>
      ) : verification === 'verified' ? (
        <Button label="Back to profile" onPress={() => router.back()} />
      ) : (
        <>
          <Button
            label={step === 0 ? 'Start — photo of your ID' : step === 1 ? 'Continue — quick selfie' : 'Send for review'}
            onPress={advance}
          />
          <Button label="Maybe later" variant="ghost" onPress={() => router.back()} style={{ marginTop: spacing.xs }} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  stepIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    fontFamily: font.semibold,
    fontSize: 14,
    color: colors.muted,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.sand,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  pendingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.amberSoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
});
