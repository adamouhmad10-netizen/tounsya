import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button } from '../../src/components/ui';
import { colors, font } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';

/**
 * Publish success — built to the approved frame `03-publish-success 1.png`
 * (390x844): a green check medallion (pale ring + green disc), a serif
 * "Published!" headline, two lines of copy, a teal "View my <kind>" button and
 * a "Back to home" link. No confetti, no Share button.
 *
 * Frame: medallion 108 at y246, title y386, copy y432-468, button y560, link y643.
 */
const REF = {
  gutter: 20,
  medallionTop: 246,
  medallion: 108,
  medallionToTitle: 26,
  titleToBody: 12,
  bodyToButton: 88,
  buttonToLink: 31,
};

export default function PublishSuccess() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();
  const { kind } = useLocalSearchParams<{ kind?: string; city?: string }>();
  const pop = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 12, bounciness: 10 }).start();
  }, [pop]);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const label = kind === 'request' ? 'request' : kind === 'event' ? 'event' : kind === 'trip' ? 'trip' : 'offer';
  const size = hero(REF.medallion);

  return (
    <View style={[styles.container, { paddingHorizontal: gutter }]}>
      <View style={{ height: Math.max(insets.top, v(REF.medallionTop)) }} />

      <Animated.View style={{ alignItems: 'center', transform: [{ scale: pop }] }}>
        <Svg width={size} height={size} viewBox="0 0 108 108">
          <Circle cx="54" cy="54" r="54" fill={colors.greenSoft} />
          <Circle cx="54" cy="54" r="34" fill={colors.green} />
          <Path d="M42 55 L50 63 L67 45" stroke={colors.white} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Animated.View>

      <Text style={[styles.title, { marginTop: v(REF.medallionToTitle) }]}>Published!</Text>
      <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
        Your {label} is now visible to Tunisians near Paris.{'\n'}We will notify you when someone answers.
      </Text>

      <View style={{ height: v(REF.bodyToButton) }} />

      <Button label={`View my ${label}`} onPress={() => router.replace('/my-posts')} style={{ alignSelf: 'stretch' }} />
      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace('/(tabs)/home')}
        hitSlop={8}
        style={{ marginTop: v(REF.buttonToLink) }}
      >
        <Text style={styles.link}>Back to home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 30,
    lineHeight: 38,
    color: colors.ink,
    textAlign: 'center',
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.muted,
    textAlign: 'center',
    alignSelf: 'center',
    maxWidth: 340,
  },
  link: {
    fontFamily: font.semibold,
    fontSize: 15,
    color: colors.blue,
    textAlign: 'center',
  },
});
