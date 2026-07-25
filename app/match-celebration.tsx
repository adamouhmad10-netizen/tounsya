import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '../src/components/Icon';
import { useApp } from '../src/state/AppState';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * Match celebration — built to the approved Figma frame `03-match-success`
 * (390x844): navy ground, serif headline, one line of support copy, two
 * overlapping avatars with a coral heart badge, a coral gradient CTA and a
 * text link.
 *
 * Frame: headline glyphs y200..229, support copy y249..261, avatar cluster
 * y322..461 (208 wide), CTA 350x52 at y580, link at y663.
 */
const REF = {
  gutter: 20,
  titleTop: 196,
  titleToBody: 11,
  bodyToAvatars: 60,
  avatar: 117,
  avatarsToCta: 118,
  ctaHeight: 52,
  ctaToLink: 31,
  bottom: 167,
};

export default function MatchCelebration() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();
  const { user } = useApp();
  const { name, initial } = useLocalSearchParams<{ name?: string; initial?: string }>();
  const pop = useRef(new Animated.Value(0.86)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 11, bounciness: 9 }).start();
  }, [pop]);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const avatar = hero(REF.avatar);
  const them = name ?? 'Yosra';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ flexGrow: 1, paddingHorizontal: gutter }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ height: Math.max(insets.top, v(REF.titleTop)) }} />

      <Text style={styles.title}>It’s a match!</Text>
      <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
        You and {them} like each other
      </Text>

      <Animated.View
        style={[styles.avatarRow, { marginTop: v(REF.bodyToAvatars), transform: [{ scale: pop }] }]}
      >
        <View style={[styles.avatar, styles.avatarMe, { width: avatar, height: avatar, borderRadius: avatar / 2 }]}>
          <Text style={[styles.avatarInitial, { fontSize: avatar * 0.31 }]}>{user.initial}</Text>
        </View>
        <View
          style={[
            styles.avatar,
            styles.avatarThem,
            { width: avatar, height: avatar, borderRadius: avatar / 2, marginLeft: -avatar * 0.22 },
          ]}
        >
          <Text style={[styles.avatarInitial, { fontSize: avatar * 0.31 }]}>
            {(initial as string) ?? 'Y'}
          </Text>
        </View>
        <View style={[styles.heartBadge, { bottom: -18 }]}>
          <Icon name="heart" size={17} color={colors.white} />
        </View>
      </Animated.View>

      <View style={{ flexGrow: 1, flexBasis: 0, minHeight: v(REF.avatarsToCta) }} />

      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace('/chat/nour')}
        style={({ pressed }) => [styles.cta, pressed && { opacity: 0.93 }]}
      >
        <LinearGradient
          colors={[colors.coral, colors.pink]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <Text style={styles.ctaLabel}>Say ahla 👋</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.back()}
        hitSlop={10}
        style={{ marginTop: v(REF.ctaToLink) }}
      >
        <Text style={styles.link}>Keep browsing</Text>
      </Pressable>

      <View style={{ height: insets.bottom + v(REF.bottom) }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.navyDeep,
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 30,
    lineHeight: 38,
    color: colors.cream,
    textAlign: 'center',
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.onDarkMuted,
    textAlign: 'center',
  },
  avatarRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.coral,
  },
  avatarMe: {
    backgroundColor: colors.navy,
  },
  avatarThem: {
    backgroundColor: colors.pinkInk,
  },
  avatarInitial: {
    fontFamily: font.serifBold,
    color: colors.cream,
  },
  heartBadge: {
    position: 'absolute',
    alignSelf: 'center',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cta: {
    height: REF.ctaHeight,
    borderRadius: radius.pill,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaLabel: {
    fontFamily: font.semibold,
    fontSize: 15,
    color: colors.white,
  },
  link: {
    fontFamily: font.semibold,
    fontSize: 14,
    color: colors.blue,
    textAlign: 'center',
  },
});
