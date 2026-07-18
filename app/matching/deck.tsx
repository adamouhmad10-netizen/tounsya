import React, { useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { matchProfiles } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, shadow, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { CircleButton, EmptyState, HeaderBar } from '../../src/components/ui';

export default function MatchingDeck() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { matchingEnabled, likeProfile, isSaved, toggleSaved } = useApp();
  const [index, setIndex] = useState(0);
  const slide = useRef(new Animated.Value(0)).current;

  if (!matchingEnabled) return <Redirect href="/matching" />;

  const profile = matchProfiles[index];

  const advance = (liked: boolean) => {
    if (!profile) return;
    Animated.timing(slide, {
      toValue: liked ? 1 : -1,
      duration: 260,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      slide.setValue(0);
      if (liked) {
        likeProfile(profile.id);
        // The first like celebrates a mutual match, as in the reference flow.
        if (profile.id === 'm1') {
          router.push({ pathname: '/match-celebration', params: { name: profile.name, initial: profile.initial } });
        }
      }
      setIndex((i) => i + 1);
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream, paddingTop: insets.top + 8 }}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <HeaderBar
          right={
            <CircleButton icon="sliders" label="Matching settings" onPress={() => router.push('/matching/settings')} />
          }
        />
        <Text style={[type.overline, { color: colors.pink }]}>RENCONTRE</Text>
        <Text style={[type.display, { marginTop: 4 }]}>Discover</Text>
      </View>

      <View style={{ flex: 1, paddingHorizontal: spacing.xxl, paddingTop: spacing.lg }}>
        {!profile ? (
          <EmptyState
            icon="heart"
            title="You’ve seen everyone nearby"
            body="New members join every day. Widen your distance in settings, or check back tomorrow."
            actionLabel="Matching settings"
            onAction={() => router.push('/matching/settings')}
          />
        ) : (
          <Animated.View
            style={{
              flex: 1,
              transform: [
                { translateX: slide.interpolate({ inputRange: [-1, 1], outputRange: [-420, 420] }) },
                { rotate: slide.interpolate({ inputRange: [-1, 1], outputRange: ['-9deg', '9deg'] }) },
              ],
            }}
          >
            {/* peek of next card */}
            {matchProfiles[index + 1] && <View style={styles.nextCard} />}
            <LinearGradient
              colors={profile.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              {/* big serif initial, arch-shaped card as in reference */}
              <Text style={styles.bigInitial}>{profile.initial}</Text>
              <View style={styles.cardBottom}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.name}>
                    {profile.name}, {profile.age}
                  </Text>
                  {profile.verified && (
                    <View style={styles.verifiedPill}>
                      <Icon name="shieldCheck" size={12} color={colors.white} />
                      <Text style={styles.verifiedText}>Verified</Text>
                    </View>
                  )}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 }}>
                  <Icon name="mapPin" size={13} color="rgba(255,255,255,0.85)" />
                  <Text style={styles.origin}>{profile.origin}</Text>
                </View>
                <Text style={styles.bio} numberOfLines={2}>{profile.bio}</Text>
                <View style={{ flexDirection: 'row', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                  {profile.interests.map((i) => (
                    <View key={i} style={styles.interest}>
                      <Text style={styles.interestText}>{i}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </LinearGradient>
          </Animated.View>
        )}
      </View>

      {/* Actions */}
      {profile && (
        <View style={[styles.actions, { paddingBottom: insets.bottom + 24 }]}>
          <CircleButton icon="x" size={56} bg={colors.white} color={colors.muted} label="Pass" onPress={() => advance(false)} style={shadow.card} />
          <CircleButton
            icon="heartFilled"
            size={68}
            bg={colors.pink}
            color={colors.white}
            label="Like"
            onPress={() => advance(true)}
            style={shadow.float}
          />
          <CircleButton
            icon={isSaved(profile.id) ? 'bookmarkFilled' : 'bookmark'}
            size={56}
            bg={colors.white}
            color={isSaved(profile.id) ? colors.amber : colors.muted}
            label="Save for later"
            onPress={() => toggleSaved(profile.id)}
            style={shadow.card}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderTopLeftRadius: 170,
    borderTopRightRadius: 170,
    borderBottomLeftRadius: radius.xl + 6,
    borderBottomRightRadius: radius.xl + 6,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    ...shadow.float,
  },
  nextCard: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    bottom: -8,
    borderTopLeftRadius: 170,
    borderTopRightRadius: 170,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    backgroundColor: colors.sand,
  },
  bigInitial: {
    position: 'absolute',
    alignSelf: 'center',
    top: '16%',
    fontFamily: font.serif,
    fontSize: 190,
    color: 'rgba(255,255,255,0.22)',
  },
  cardBottom: {
    padding: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  name: {
    fontFamily: font.serif,
    fontSize: 27,
    color: colors.white,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.24)',
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: 9,
  },
  verifiedText: {
    fontFamily: font.semibold,
    fontSize: 11,
    color: colors.white,
  },
  origin: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.9)',
  },
  bio: {
    fontFamily: font.regular,
    fontSize: 13.5,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.92)',
    marginTop: 8,
  },
  interest: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  interestText: {
    fontFamily: font.medium,
    fontSize: 12,
    color: colors.white,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    paddingTop: spacing.lg,
  },
});
