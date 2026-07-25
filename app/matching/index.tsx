import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../src/components/Icon';
import { Button, CircleButton } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';

/**
 * Matching gate — built to the approved frame `01-matching-optin 1.svg`
 * (390x844): back button + centred "Rencontre" title, a pink medallion with a
 * heart outline, the serif headline, two lines of copy, a three-item checklist
 * with green check circles, a coral gradient CTA and a "Not now" link.
 *
 * Rencontre is opt-in and off by default — this is the only screen until a
 * member explicitly enables it.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToHero: 89,
  hero: 128,
  heroToTitle: 42,
  titleToBody: 16,
  bodyToList: 37,
  listPitch: 38,
  listToCta: 68,
  ctaHeight: 52,
  ctaToLink: 31,
};

const checklist = [
  'Profile hidden until you opt in',
  'Only mutual likes can message',
  'Turn it off anytime — one tap',
];

export default function MatchingGate() {
  const router = useRouter();
  const { t, matchingEnabled, setMatchingEnabled } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();

  if (matchingEnabled) return <Redirect href="/matching/deck" />;

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const heroSize = hero(REF.hero);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, v(REF.headerTop)),
          paddingHorizontal: gutter,
          paddingBottom: insets.bottom + v(28),
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
          <Text style={styles.headerTitle}>Rencontre</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={[styles.hero, { width: heroSize, height: heroSize, borderRadius: heroSize / 2, marginTop: v(REF.headerToHero) }]}>
          <Icon name="heart" size={heroSize * 0.38} color={colors.pink} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.heroToTitle) }]}>Meet Tunisians, your way</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          Matching is off by default and completely optional. Nobody sees you until you turn it on.
        </Text>

        <View style={{ marginTop: v(REF.bodyToList), gap: v(REF.listPitch - 22) }}>
          {checklist.map((item) => (
            <View key={item} style={styles.checkRow}>
              <View style={styles.checkCircle}>
                <Icon name="check" size={13} color={colors.greenInk} strokeWidth={3} />
              </View>
              <Text style={styles.checkLabel}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: v(REF.listToCta) }} />

        <Button
          label="Turn on Matching"
          variant="gradient"
          onPress={() => {
            setMatchingEnabled(true);
            router.replace('/matching/deck');
          }}
        />
        <Button label="Not now" variant="ghost" onPress={() => router.back()} style={{ marginTop: v(REF.ctaToLink - 20) }} />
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
  hero: {
    alignSelf: 'center',
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
    textAlign: 'center',
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
    alignSelf: 'center',
    maxWidth: 340,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkLabel: {
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  },
});
