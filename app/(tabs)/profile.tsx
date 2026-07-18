import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Avatar, Badge, Card, Row, Screen, Toggle } from '../../src/components/ui';

export default function Profile() {
  const router = useRouter();
  const {
    t, user, myPosts, savedIds, matchingEnabled, setMatchingEnabled,
    verification, anonymousMode, setAnonymousMode, signOut,
  } = useApp();

  const offers = myPosts.filter((p) => p.kind === 'offer').length + 7;
  const requests = myPosts.filter((p) => p.kind === 'request').length + 3;

  return (
    <Screen padded={false} bottomSpace={28}>
      {/* Header */}
      <View style={styles.headerCard}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
          <Avatar initial={user.initial} color={colors.teal} size={72} verified={user.verified} />
          <View style={{ flex: 1 }}>
            <Text style={[type.title, { color: colors.onDark }]} numberOfLines={1}>{user.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3, flexWrap: 'wrap' }}>
              <Icon name="mapPin" size={13} color={colors.onDarkMuted} />
              <Text style={[type.small, { color: colors.onDarkMuted }]}>
                {user.city}, {user.country} · from Sfax
              </Text>
            </View>
            {user.verified && (
              <View style={{ marginTop: 7, flexDirection: 'row' }}>
                <Badge kind="verified" label="Identity verified" />
              </View>
            )}
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Edit profile" style={styles.editBtn}>
            <Icon name="edit" size={16} color={colors.onDark} />
          </Pressable>
        </View>
        <Text style={[type.small, { color: colors.onDarkMuted, marginTop: spacing.lg, lineHeight: 20 }]}>
          {user.bio}
        </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsCard}>
        <Pressable style={styles.stat} onPress={() => router.push('/my-posts')} accessibilityRole="button">
          <Text style={styles.statNum}>{offers}</Text>
          <Text style={styles.statLabel}>{t.offers.toUpperCase()}</Text>
        </Pressable>
        <View style={styles.statDivider} />
        <Pressable style={styles.stat} onPress={() => router.push('/my-posts')} accessibilityRole="button">
          <Text style={styles.statNum}>{requests}</Text>
          <Text style={styles.statLabel}>{t.requests.toUpperCase()}</Text>
        </Pressable>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="star" size={15} color={colors.amber} />
            <Text style={styles.statNum}>4.9</Text>
          </View>
          <Text style={styles.statLabel}>{t.rating.toUpperCase()}</Text>
        </View>
      </View>

      {/* Matching opt-in card */}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/matching')}
        style={({ pressed }) => [{ marginHorizontal: spacing.xl, marginTop: spacing.md }, pressed && { opacity: 0.92 }]}
      >
        <LinearGradient
          colors={matchingEnabled ? [colors.pink, colors.coral] : [colors.coralSoft, colors.pinkSoft]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.matchingCard}
        >
          <View style={[styles.matchingIcon, matchingEnabled && { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
            <Icon name="heartFilled" size={18} color={matchingEnabled ? colors.white : colors.pink} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[type.bodyMedium, matchingEnabled && { color: colors.white }]}>
              {matchingEnabled ? 'Matching is on' : 'Enable Matching'}
            </Text>
            <Text style={[type.caption, matchingEnabled && { color: 'rgba(255,255,255,0.85)' }]}>
              {matchingEnabled ? 'Open Rencontre · manage anytime' : 'Off by default — opt in anytime'}
            </Text>
          </View>
          <Toggle
            value={matchingEnabled}
            onChange={(v) => {
              if (v) router.push('/matching');
              else setMatchingEnabled(false);
            }}
          />
        </LinearGradient>
      </Pressable>

      {/* Menu */}
      <Card padded={false} style={{ marginHorizontal: spacing.xl, marginTop: spacing.lg }}>
        <Row icon="gift" label={t.myOffers} value={`${offers}`} onPress={() => router.push('/my-posts')} />
        <View style={styles.divider} />
        <Row icon="search" label={t.myRequests} value={`${requests}`} onPress={() => router.push('/my-posts')} />
        <View style={styles.divider} />
        <Row icon="bookmark" label={t.savedListings} value={`${savedIds.length}`} onPress={() => router.push('/saved')} />
        <View style={styles.divider} />
        <Row icon="message" label={t.messages} onPress={() => router.push('/(tabs)/messages')} />
      </Card>

      <Card padded={false} style={{ marginHorizontal: spacing.xl, marginTop: spacing.lg }}>
        <Row
          icon="shieldCheck"
          label={t.identityVerification}
          value={verification === 'verified' ? 'Verified ✓' : verification === 'pending' ? 'In review' : 'Not started'}
          onPress={() => router.push('/verify')}
        />
        <View style={styles.divider} />
        <Row
          icon="eye"
          label={t.anonymousMode}
          right={<Toggle value={anonymousMode} onChange={setAnonymousMode} />}
          onPress={() => setAnonymousMode(!anonymousMode)}
        />
        <View style={styles.divider} />
        <Row icon="settings" label={t.settings} onPress={() => router.push('/settings')} />
      </Card>

      <Card padded={false} style={{ marginHorizontal: spacing.xl, marginTop: spacing.lg }}>
        <Row
          icon="logOut"
          label={t.signOut}
          danger
          onPress={() => {
            signOut();
            router.replace('/welcome');
          }}
        />
      </Card>

      <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.xl, color: colors.faint }]}>
        Tounsya · Ahla w sahla · v1.0 prototype
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: colors.navy,
    marginHorizontal: spacing.xl,
    borderRadius: radius.xl + 2,
    padding: spacing.xl,
  },
  editBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,247,232,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: spacing.xl,
    marginTop: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: spacing.lg,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statNum: {
    fontFamily: font.serif,
    fontSize: 20,
    color: colors.ink,
  },
  statLabel: {
    fontFamily: font.semibold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.muted,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.line,
  },
  matchingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  matchingIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginLeft: 64,
  },
});
