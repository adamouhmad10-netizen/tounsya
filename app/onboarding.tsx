import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button } from '../src/components/ui';
import { colors, font } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * Onboarding — built to the approved Figma frame `03-onboarding` (390x844):
 * a white arch holding a sun, a dotted flight path and three sea bands, then
 * the headline, two lines of body copy, the pager dots and a navy CTA.
 */
const REF = {
  gutter: 20,
  skipTop: 69,
  /** Slack gaps. flexGrow is set to these so spare height is shared in the
   *  same proportion the design uses, instead of being split evenly. */
  skipToArch: 99,
  arch: { width: 220, height: 215, top: 189 },
  archToTitle: 58,
  titleToBody: 17,
  bodyToDots: 72,
  dotsToButton: 58,
  buttonToCaption: 15,
  bottom: 58,
};

/** The arch scene, drawn in the frame's own 220x215 box. */
function SunSeaArch({ width }: { width: number }) {
  const height = (width * REF.arch.height) / REF.arch.width;
  return (
    <Svg width={width} height={height} viewBox="0 0 220 215">
      <Path d="M0 215 V110 C0 49.2 49.2 0 110 0 C170.8 0 220 49.2 220 110 V215 Z" fill={colors.white} />
      <Circle cx={81} cy={72} r={22} fill={colors.amber} />
      <Path
        d="M40 90 C 72 34 150 34 182 70"
        stroke={colors.coral}
        strokeWidth={2.6}
        strokeDasharray="1 9"
        strokeLinecap="round"
        fill="none"
      />
      <Path d="M170 52 l14 8 -13 7 z" fill={colors.navy} />
      <Path d="M0 118 Q 27 105 55 118 T 110 118 T 165 118 T 220 118 V215 H0 Z" fill={colors.teal} />
      <Path d="M0 148 Q 27 135 55 148 T 110 148 T 165 148 T 220 148 V215 H0 Z" fill={colors.blue} />
      <Path d="M0 178 Q 27 165 55 178 T 110 178 T 165 178 T 220 178 V215 H0 Z" fill={colors.navy} />
    </Svg>
  );
}

export default function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();

  const gutter = Math.round((frameW * REF.gutter) / 390);
  // The arch keeps its share of the frame and never crowds the gutters.
  const archW = Math.min(hero(REF.arch.width), frameW - gutter * 2);

  return (
    <View style={[styles.screen, { paddingHorizontal: gutter, paddingTop: Math.max(insets.top, v(REF.skipTop) - 9) }]}>
      <Pressable onPress={() => router.push('/signin')} accessibilityRole="button" style={styles.skip} hitSlop={12}>
        <Text style={styles.skipLabel}>Skip</Text>
      </Pressable>

      <View style={{ height: v(REF.skipToArch) }} />

      <View style={{ alignSelf: 'center' }}>
        <SunSeaArch width={archW} />
      </View>

      <Text style={[styles.title, { marginTop: v(REF.archToTitle) }]}>Offer a hand</Text>
      <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
        Post what you need, or what you can give. Someone from the community answers.
      </Text>

      {/* The only flexible gap: all slack collects here, so the artwork block
          and the action block each keep their approved internal spacing. */}
      <View style={{ flexGrow: 1, flexBasis: 0, minHeight: 12 }} />

      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <Button
        label="Next"
        variant="dark"
        onPress={() => router.push('/signin')}
        style={{ marginTop: v(REF.dotsToButton) }}
      />
      <Text style={[styles.caption, { marginTop: v(REF.buttonToCaption), marginBottom: insets.bottom + v(REF.bottom) }]}>
        Takes less than a minute
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  skip: {
    alignSelf: 'flex-end',
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  skipLabel: {
    fontFamily: font.medium,
    fontSize: 14,
    color: colors.muted,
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
    fontSize: 15,
    lineHeight: 18,
    color: colors.muted,
    textAlign: 'center',
    alignSelf: 'center',
    maxWidth: 320,
  },
  dots: {
    flexDirection: 'row',
    gap: 9,
    alignSelf: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.lineStrong,
  },
  dotActive: {
    backgroundColor: colors.coral,
  },
  caption: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 18,
    color: colors.muted,
    textAlign: 'center',
  },
});
