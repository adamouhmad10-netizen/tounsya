import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TounsyaMark } from '../src/components/TounsyaLogo';
import { WorldMap, MAP_ASPECT } from '../src/components/WorldMap';
import { Button } from '../src/components/ui';
import { colors, font, spacing } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * Welcome — built to the approved Figma frame `02-welcome` (390x844):
 * navy ground, cream logo tile at 88x88, "Ahla bik!" in the display serif,
 * the world map, a two-line tagline, a coral primary CTA and a text link.
 *
 * The reference metrics below are read straight off the frame; on other
 * devices the same composition is preserved and only the slack between blocks
 * flexes.
 */
const REF = {
  gutter: 20,
  tile: 88,
  tileRadius: 21,
  /** Frame band tops/gaps, in 390x844 space. */
  topToTile: 150,
  tileToTitle: 47,
  titleToMap: 45, // flexes
  mapWidth: 350,
  mapToTagline: 36,
  taglineToButton: 67, // flexes
  buttonToLink: 30,
  bottom: 86,
};

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();

  const gutter = Math.round((frameW * REF.gutter) / 390);
  // The map keeps its share of the frame width, and shrinks proportionally on
  // short devices so the stack still fits without touching type or controls.
  const mapW = Math.round(hero(frameW * (REF.mapWidth / 390)));
  const tile = hero(REF.tile);

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top, v(REF.topToTile)),
          paddingBottom: insets.bottom + v(REF.bottom),
          paddingHorizontal: gutter,
          alignItems: 'center',
        }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={[styles.tile, { width: tile, height: tile, borderRadius: Math.round((REF.tileRadius / REF.tile) * tile) }]}>
          <TounsyaMark size={tile * 0.62} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.tileToTitle) }]}>Ahla bik!</Text>

        {/* The two spacers carry all the slack in the design's own 45:67 ratio.
            Basis 0 means they collapse on a short device instead of forcing the
            screen to scroll, and no element ever leaves its place in the stack. */}
        <View style={{ flexGrow: REF.titleToMap, flexBasis: 0, minHeight: 8 }} />

        <View style={{ width: mapW, aspectRatio: MAP_ASPECT }}>
          <WorldMap width={mapW} />
        </View>

        <Text style={[styles.tagline, { marginTop: v(REF.mapToTagline) }]}>
          Offer a hand, or find one —{'\n'}Tunisians helping Tunisians, worldwide.
        </Text>

        <View style={{ flexGrow: REF.taglineToButton, flexBasis: 0, minHeight: 8 }} />

        <Button
          label="Get started"
          variant="coral"
          onPress={() => router.push('/onboarding')}
          style={{ alignSelf: 'stretch' }}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/signin')}
          hitSlop={10}
          style={{ marginTop: v(REF.buttonToLink) }}
        >
          <Text style={styles.link}>I already have an account</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.navyDeep,
  },
  tile: {
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 34,
    lineHeight: 40,
    color: colors.cream,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 23,
    color: colors.onDarkMuted,
    textAlign: 'center',
  },
  link: {
    fontFamily: font.semibold,
    fontSize: 15,
    color: colors.cream,
    textAlign: 'center',
  },
});
