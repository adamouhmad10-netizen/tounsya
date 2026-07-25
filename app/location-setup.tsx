import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Button, CircleButton } from '../src/components/ui';
import { CitySheet } from '../src/components/CitySheet';
import { useApp } from '../src/state/AppState';
import { colors, font, radius, spacing } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * Location permission — built to the approved Figma frame `07-location`
 * (390x844): a pale blue map card with a coral pin, the serif question, two
 * lines of body copy, a teal primary CTA and a white secondary that opens the
 * Choose-a-city sheet.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToMap: 42,
  map: { width: 352, height: 222 },
  mapToTitle: 45,
  titleToBody: 11,
  bodyToPrimary: 40,
  primaryToSecondary: 11,
};

/** The stylised map card: pale ground, white roads, a soft coral pin halo. */
function MapCard({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 352 222">
      <Rect width={352} height={222} rx={20} fill={colors.blueSoft} />
      <Path d="M74 0 L36 222" stroke={colors.white} strokeWidth={7} fill="none" />
      <Path d="M196 0 L182 222" stroke={colors.white} strokeWidth={7} fill="none" />
      <Path d="M0 74 L352 62" stroke={colors.white} strokeWidth={7} fill="none" />
      <Circle cx={176} cy={111} r={38} fill={colors.coral} opacity={0.22} />
      <Path
        d="M176 88 C 167 88 160 95 160 104 C 160 116 176 133 176 133 C 176 133 192 116 192 104 C 192 95 185 88 176 88 Z"
        fill="none"
        stroke={colors.coral}
        strokeWidth={2.6}
      />
      <Circle cx={176} cy={103} r={5.5} fill="none" stroke={colors.coral} strokeWidth={2.6} />
    </Svg>
  );
}

export default function LocationSetup() {
  const router = useRouter();
  const { t, completeProfile } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();
  const [cityOpen, setCityOpen] = useState(false);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const mapW = frameW - gutter * 2;
  const mapH = Math.round(hero((mapW * REF.map.height) / REF.map.width));

  const proceed = (city?: string) => {
    if (city) completeProfile({ city });
    router.push('/profile-setup');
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
        <View style={{ alignSelf: 'flex-start' }}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
        </View>

        <View style={{ marginTop: v(REF.headerToMap) }}>
          <MapCard width={mapW} height={mapH} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.mapToTitle) }]}>Where are you right now?</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          Tounsya shows offers, events and travelers near you first. You can change city anytime.
        </Text>

        <Button
          label="Use my current location"
          icon="mapPin"
          onPress={() => proceed('Paris')}
          style={{ marginTop: v(REF.bodyToPrimary) }}
        />
        <Button
          label="Choose a city manually"
          variant="secondary"
          onPress={() => setCityOpen(true)}
          style={{ marginTop: v(REF.primaryToSecondary) }}
        />
      </ScrollView>

      <CitySheet
        visible={cityOpen}
        onClose={() => setCityOpen(false)}
        onConfirm={(city) => {
          setCityOpen(false);
          proceed(city);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.muted,
  },
});
