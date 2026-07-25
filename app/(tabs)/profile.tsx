import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon, type IconName } from '../../src/components/Icon';

/**
 * Profile — built to the approved frame `01-profile 1.svg` (390x844):
 *
 *   navy hero        full-bleed y0..250, centred coral avatar, name (serif),
 *                    location line, settings gear top-right at x326
 *   stat card        350x72 r? at y274 — 4 columns: Offers / Requests / Posts / ★Rating
 *   verify card      350x60 teal (#D9F0F1) at y362, shield + chevron
 *   menu rows        350x50 white cards at y442 on a 58 px pitch
 */
const REF = {
  frame: 390,
  gutter: 20,
  heroHeight: 250,
  avatar: 88,
  avatarTop: 84,
  avatarToName: 14,
  nameToLocation: 14,
  statTop: 274,
  statHeight: 72,
  verifyTop: 362,
  verifyHeight: 60,
  menuTop: 442,
  rowHeight: 50,
  rowPitch: 58,
};

interface MenuItem {
  icon: IconName;
  label: string;
  value?: string;
  onPress: () => void;
}

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const {
    t, user, myPosts, savedIds, matchingEnabled, communityPosts,
  } = useApp();

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const offers = myPosts.filter((p) => p.kind === 'offer').length + 4;
  const requests = myPosts.filter((p) => p.kind === 'request').length + 2;
  const posts = communityPosts.length + 7;

  const stats = [
    { num: `${offers}`, label: 'Offers' },
    { num: `${requests}`, label: 'Requests' },
    { num: `${posts}`, label: 'Posts' },
    { num: '4.8', label: 'Rating', star: true },
  ];

  const menu: MenuItem[] = [
    { icon: 'gift', label: 'My offers & requests', onPress: () => router.push('/my-posts?tab=all') },
    { icon: 'message', label: 'My community posts', onPress: () => router.push('/my-posts?tab=community') },
    { icon: 'bookmark', label: 'Saved items', value: savedIds.length ? `${savedIds.length}` : undefined, onPress: () => router.push('/saved') },
    { icon: 'starOutline', label: 'Reviews', onPress: () => router.push('/reviews') },
    { icon: 'heart', label: `Matching — ${matchingEnabled ? 'enabled' : 'off'}`, onPress: () => router.push('/matching') },
    { icon: 'settings', label: 'Settings & privacy', onPress: () => router.push('/settings') },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Navy hero sits behind the safe-area inset. */}
      <View style={[styles.hero, { height: v(REF.heroHeight) + insets.top, paddingTop: insets.top }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.settings}
          onPress={() => router.push('/settings')}
          style={[styles.gear, { top: insets.top + 28 }]}
        >
          <Icon name="settings" size={18} color={colors.onDark} />
        </Pressable>
        <View style={{ alignItems: 'center', marginTop: v(REF.avatarTop) - insets.top }}>
          <View style={[styles.avatar, { width: REF.avatar, height: REF.avatar, borderRadius: REF.avatar / 2 }]}>
            <Text style={styles.avatarInitial}>{user.initial}</Text>
          </View>
          <Text style={[styles.name, { marginTop: v(REF.avatarToName) }]} numberOfLines={1}>{user.name}</Text>
          <Text style={[styles.location, { marginTop: v(REF.nameToLocation) }]} numberOfLines={1}>
            {user.city}, {user.country} · member since 2026
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: gutter, paddingTop: v(REF.statTop - REF.heroHeight), paddingBottom: 88 + insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats — the Rating column opens Reviews. */}
        <View style={styles.statCard}>
          {stats.map((s, i) => {
            const inner = (
              <>
                <View style={styles.statNumRow}>
                  {s.star && <Icon name="star" size={15} color={colors.amber} />}
                  <Text style={styles.statNum}>{s.num}</Text>
                </View>
                <Text style={styles.statLabel}>{s.label}</Text>
              </>
            );
            return (
              <React.Fragment key={s.label}>
                {i > 0 && <View style={styles.statDivider} />}
                {s.star ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="See reviews"
                    onPress={() => router.push('/reviews')}
                    style={({ pressed }) => [styles.stat, pressed && { opacity: 0.6 }]}
                  >
                    {inner}
                  </Pressable>
                ) : (
                  <View style={styles.stat}>{inner}</View>
                )}
              </React.Fragment>
            );
          })}
        </View>

        {/* Verify identity */}
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/verify')}
          style={({ pressed }) => [styles.verifyCard, { marginTop: v(REF.verifyTop - REF.statTop - REF.statHeight) }, pressed && { opacity: 0.94 }]}
        >
          <Icon name="shield" size={18} color={colors.tealDeep} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.verifyTitle}>Verify your identity</Text>
            <Text style={styles.verifySub}>Get the green badge neighbours trust</Text>
          </View>
          <Icon name="chevronRight" size={18} color={colors.tealDeep} />
        </Pressable>

        {/* Menu */}
        <View style={{ marginTop: v(REF.menuTop - REF.verifyTop - REF.verifyHeight), gap: 8 }}>
          {menu.map((m) => (
            <Pressable
              key={m.label}
              accessibilityRole="button"
              onPress={m.onPress}
              style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.sand }]}
            >
              <Icon name={m.icon} size={18} color={colors.ink} />
              <Text style={styles.rowLabel} numberOfLines={1}>{m.label}</Text>
              {m.value ? <Text style={styles.rowValue}>{m.value}</Text> : null}
              <Icon name="chevronRight" size={18} color={colors.steel} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.navy,
  },
  gear: {
    position: 'absolute',
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,247,232,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  avatar: {
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontFamily: font.serifBold,
    fontSize: 34,
    color: colors.cream,
  },
  name: {
    fontFamily: font.serifBold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.cream,
  },
  location: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onDarkMuted,
  },
  statCard: {
    flexDirection: 'row',
    height: REF.statHeight,
    borderRadius: radius.row,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  statNumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statNum: {
    fontFamily: font.serifBold,
    fontSize: 20,
    color: colors.ink,
  },
  statLabel: {
    fontFamily: font.regular,
    fontSize: 12,
    color: colors.muted,
  },
  statDivider: {
    width: 1,
    height: 34,
    backgroundColor: colors.border,
  },
  verifyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: REF.verifyHeight,
    borderRadius: radius.tile,
    backgroundColor: colors.tealSoft,
    paddingHorizontal: 16,
  },
  verifyTitle: {
    fontFamily: font.semibold,
    fontSize: 14.5,
    lineHeight: 19,
    color: colors.tealDeep,
  },
  verifySub: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.tealInk,
    marginTop: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    height: REF.rowHeight,
    borderRadius: radius.tile,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
  },
  rowLabel: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.medium,
    fontSize: 15,
    color: colors.ink,
  },
  rowValue: {
    fontFamily: font.regular,
    fontSize: 13,
    color: colors.muted,
  },
});
