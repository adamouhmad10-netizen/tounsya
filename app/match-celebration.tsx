import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../src/state/AppState';
import { colors, font, spacing } from '../src/theme/tokens';
import { Avatar, Button } from '../src/components/ui';

export default function MatchCelebration() {
  const router = useRouter();
  const { user } = useApp();
  const { name, initial } = useLocalSearchParams<{ name?: string; initial?: string }>();
  const pop = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 10, bounciness: 14 }).start();
  }, [pop]);

  return (
    <LinearGradient colors={[colors.coral, colors.pink]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
      <Animated.View style={{ alignItems: 'center', transform: [{ scale: pop }] }}>
        <Text style={styles.overline}>IT’S A MATCH</Text>
        <Text style={styles.title}>
          You & {name ?? 'Yosra'}
        </Text>
        <Text style={styles.body}>You both liked each other. Say ahla!</Text>

        <View style={styles.avatars}>
          <View style={[styles.avatarRing, { transform: [{ rotate: '-6deg' }] }]}>
            <Avatar initial={user.initial} color={colors.navy} size={84} />
          </View>
          <View style={[styles.avatarRing, { marginLeft: -18, transform: [{ rotate: '6deg' }] }]}>
            <Avatar initial={(initial as string) ?? 'Y'} color={colors.teal} size={84} />
          </View>
        </View>
      </Animated.View>

      <View style={{ width: '100%' }}>
        <Button
          label="Send a message"
          variant="secondary"
          icon="message"
          onPress={() => router.replace('/chat/c1')}
        />
        <Button
          label="Keep discovering"
          variant="outlineDark"
          onPress={() => router.back()}
          style={{ marginTop: spacing.md }}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: spacing.xxl,
    paddingVertical: 60,
  },
  overline: {
    fontFamily: font.semibold,
    fontSize: 12,
    letterSpacing: 3,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: font.serifItalic,
    fontSize: 40,
    color: colors.white,
    textAlign: 'center',
  },
  body: {
    fontFamily: font.regular,
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing.md,
  },
  avatars: {
    flexDirection: 'row',
    marginTop: spacing.xxxl,
    alignItems: 'center',
  },
  avatarRing: {
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: 50,
  },
});
