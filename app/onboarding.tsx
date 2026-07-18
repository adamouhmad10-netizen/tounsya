import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button } from '../src/components/ui';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';

/** Original sun-over-sea arch scene inspired by the primary onboarding reference. */
function SunSeaArch() {
  return (
    <View style={styles.heroWrap}>
      <Svg width={250} height={230} viewBox="0 0 250 230">
        {/* arch frame */}
        <Path
          d="M15 230 V120 C15 55 62 15 125 15 C188 15 235 55 235 120 V230 Z"
          fill={colors.white}
        />
        {/* dotted flight path */}
        <Path
          d="M55 95 C 85 45 165 45 195 95"
          stroke={colors.coral}
          strokeWidth={2.4}
          strokeDasharray="1 8"
          strokeLinecap="round"
          fill="none"
        />
        <Path d="M178 62 l10 -6 -3 11 z" fill={colors.navy} />
        {/* sun */}
        <Circle cx={92} cy={84} r={22} fill={colors.amber} />
        {/* sea */}
        <Path d="M30 132 Q 55 120 80 132 T 130 132 T 180 132 T 230 132 V230 H30 Z" fill={colors.teal} />
        <Path d="M30 158 Q 55 146 80 158 T 130 158 T 180 158 T 230 158 V230 H30 Z" fill={colors.blue} />
        <Path d="M30 186 Q 55 174 80 186 T 130 186 T 180 186 T 230 186 V230 H30 Z" fill={colors.navy} />
      </Svg>
    </View>
  );
}

export default function Onboarding() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 28 }]}>
      <Pressable onPress={() => router.push('/signin')} accessibilityRole="button" style={styles.skip} hitSlop={10}>
        <Text style={[type.smallMedium, { color: colors.muted }]}>Skip</Text>
      </Pressable>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <SunSeaArch />
        <Text style={styles.overline}>HELP, BOTH WAYS</Text>
        <Text style={styles.title}>{t.offerHand}</Text>
        <Text style={styles.body}>{t.onboardingBody}</Text>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      <Button label={t.continue} variant="dark" onPress={() => router.push('/signin')} />
      <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.md, color: colors.faint }]}>
        Takes less than a minute
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xxl,
  },
  skip: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
  },
  heroWrap: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.xxxl,
  },
  overline: {
    fontFamily: font.semibold,
    fontSize: 11,
    letterSpacing: 2.4,
    color: colors.coral,
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: font.serif,
    fontSize: 32,
    lineHeight: 38,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  body: {
    ...type.body,
    color: colors.muted,
    textAlign: 'center',
    maxWidth: 290,
  },
  dots: {
    flexDirection: 'row',
    gap: 7,
    marginTop: spacing.xxl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.lineStrong,
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.coral,
  },
});
