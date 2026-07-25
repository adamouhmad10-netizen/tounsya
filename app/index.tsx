import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { TounsyaMark } from '../src/components/TounsyaLogo';
import { useApp } from '../src/state/AppState';
import { colors, font } from '../src/theme/tokens';

/**
 * Splash — built to the approved Figma frame `01-splash` (390x844): cream
 * ground, the logo mark, the Tounsya wordmark and a single line of support
 * copy, as one optically centred stack.
 *
 * Frame metrics: mark 83x64 at y=328, wordmark at y=440, caption at y=489.
 * The stack's centre sits 7px above the frame centre, which the container's
 * bottom padding reproduces at any height.
 */
const MARK_WIDTH = 83;

export default function Splash() {
  const router = useRouter();
  const { isAuthed } = useApp();
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(rise, { toValue: 0, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
    const timer = setTimeout(() => {
      router.replace(isAuthed ? '/(tabs)/home' : '/welcome');
    }, 1900);
    return () => clearTimeout(timer);
  }, [fade, rise, router, isAuthed]);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fade, transform: [{ translateY: rise }], alignItems: 'center' }}>
        <TounsyaMark size={MARK_WIDTH} />
        <Text style={styles.wordmark}>Tounsya</Text>
        <Text style={styles.caption}>The Tunisian community, wherever you are</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    // Lifts the stack to the frame's optical centre.
    paddingBottom: 14,
  },
  wordmark: {
    fontFamily: font.serifBold,
    fontSize: 40,
    lineHeight: 48,
    color: colors.navyDeep,
    textAlign: 'center',
    marginTop: 33,
  },
  caption: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.slate,
    textAlign: 'center',
    marginTop: 5,
  },
});
