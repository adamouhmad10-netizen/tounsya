import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { LogoLockup } from '../src/components/Logo';
import { useApp } from '../src/state/AppState';
import { colors } from '../src/theme/tokens';

/** Subtle repeated arch silhouette along the bottom, as in the reference splash. */
function ArchPattern() {
  const arches = Array.from({ length: 9 });
  return (
    <View style={styles.pattern} pointerEvents="none">
      {arches.map((_, i) => (
        <Svg key={i} width={44} height={64} viewBox="0 0 44 64">
          <Path
            d="M4 64 V26 C4 12 12 4 22 4 C32 4 40 12 40 26 V64"
            stroke="rgba(255,247,232,0.12)"
            strokeWidth={2}
            fill="none"
          />
        </Svg>
      ))}
    </View>
  );
}

export default function Splash() {
  const router = useRouter();
  const { isAuthed } = useApp();
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(16)).current;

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
      <Animated.View style={{ opacity: fade, transform: [{ translateY: rise }] }}>
        <LogoLockup markSize={72} onDark />
      </Animated.View>
      <ArchPattern />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pattern: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
