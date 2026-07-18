import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button } from '../../src/components/ui';
import { colors, spacing, type } from '../../src/theme/tokens';

export default function PublishSuccess() {
  const router = useRouter();
  const { kind } = useLocalSearchParams<{ kind?: string }>();
  const pop = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 12 }).start();
  }, [pop]);

  const isOffer = kind !== 'request';
  const label = isOffer ? 'offer' : 'request';

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ scale: pop }], alignItems: 'center' }}>
        <Svg width={140} height={140} viewBox="0 0 140 140">
          <Circle cx="70" cy="70" r="62" fill={colors.greenSoft} />
          <Circle cx="70" cy="70" r="44" fill={colors.green} />
          <Path d="M50 71 L64 85 L92 55" stroke={colors.white} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="24" cy="40" r="5" fill={colors.amber} />
          <Circle cx="118" cy="34" r="4" fill={colors.coral} />
          <Circle cx="116" cy="108" r="5" fill={colors.teal} />
          <Circle cx="24" cy="104" r="4" fill={colors.pink} />
        </Svg>
        <Text style={[type.display, { textAlign: 'center', marginTop: spacing.xxl }]}>
          Your {label} is live!
        </Text>
        <Text style={[type.body, { color: colors.muted, textAlign: 'center', marginTop: spacing.sm, maxWidth: 290 }]}>
          Members nearby can see it now. We’ll message you as soon as someone answers.
        </Text>
      </Animated.View>

      <View style={{ width: '100%', marginTop: spacing.huge }}>
        <Button label="View my post" onPress={() => router.replace('/my-posts')} />
        <Button label="Share" variant="secondary" icon="share" onPress={() => {}} style={{ marginTop: spacing.md }} />
        <Button label="Back to home" variant="ghost" onPress={() => router.replace('/(tabs)/home')} style={{ marginTop: spacing.xs }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
});
