import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { moments, listings } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, shadow, spacing, type } from '../../src/theme/tokens';
import { Icon, type IconName } from '../../src/components/Icon';
import { MomentCard, ListingCard } from '../../src/components/cards';
import { Avatar, Screen, SectionHeader } from '../../src/components/ui';

function ModuleShortcut({
  icon,
  label,
  tint,
  fg,
  onPress,
}: {
  icon: IconName;
  label: string;
  tint: string;
  fg: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.shortcut, pressed && { opacity: 0.85 }]}>
      <View style={[styles.shortcutIcon, { backgroundColor: tint }]}>
        <Icon name={icon} size={22} color={fg} />
      </View>
      <Text style={styles.shortcutLabel} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

export default function Home() {
  const router = useRouter();
  const { user, t } = useApp();

  return (
    <Screen padded={false} bottomSpace={24}>
      {/* Header */}
      <View style={[styles.pad, styles.headerRow]}>
        <View style={{ flex: 1 }}>
          <Text style={[type.overline, { color: colors.coral, marginBottom: 3 }]}>AHLA W SAHLA</Text>
          <Text style={type.title}>Bonjour, {user.name.split(' ')[0]}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 }}>
            <Icon name="mapPin" size={13} color={colors.muted} />
            <Text style={type.small}>{user.city}, {user.country}</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifications" style={styles.bellBtn}>
          <Icon name="bell" size={19} color={colors.ink} />
          <View style={styles.bellDot} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t.profile} onPress={() => router.push('/(tabs)/profile')}>
          <Avatar initial={user.initial} color={colors.navy} size={44} verified={user.verified} />
        </Pressable>
      </View>

      {/* Tounsya AI */}
      <Pressable onPress={() => router.push('/ai')} accessibilityRole="button" style={({ pressed }) => [styles.pad, pressed && { opacity: 0.9 }]}>
        <View style={styles.aiCard}>
          <View style={styles.aiIcon}>
            <Icon name="sparkle" size={18} color={colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[type.smallMedium, { color: colors.ink }]}>{t.askAI}</Text>
            <Text style={[type.caption, { marginTop: 1 }]} numberOfLines={1}>{t.aiPlaceholder}</Text>
          </View>
          <Icon name="mic" size={17} color={colors.muted} />
        </View>
      </Pressable>

      {/* OFFER / REQUEST */}
      <View style={[styles.pad, { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/create/offer')}
          style={({ pressed }) => [{ flex: 1 }, pressed && { transform: [{ scale: 0.98 }] }]}
        >
          <LinearGradient colors={[colors.teal, colors.tealDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.actionCard}>
            <View style={styles.actionIcon}>
              <Icon name="gift" size={19} color={colors.white} />
            </View>
            <Text style={styles.actionTitle}>OFFER</Text>
            <Text style={styles.actionBody}>{t.offerCard}</Text>
          </LinearGradient>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/create/request')}
          style={({ pressed }) => [{ flex: 1 }, pressed && { transform: [{ scale: 0.98 }] }]}
        >
          <LinearGradient colors={[colors.blue, colors.navy]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.actionCard}>
            <View style={styles.actionIcon}>
              <Icon name="search" size={19} color={colors.white} />
            </View>
            <Text style={styles.actionTitle}>REQUEST</Text>
            <Text style={styles.actionBody}>{t.requestCard}</Text>
          </LinearGradient>
        </Pressable>
      </View>

      {/* Module shortcuts */}
      <View style={[styles.pad, styles.shortcutRow]}>
        <ModuleShortcut icon="heartFilled" label={t.fundraisers} tint={colors.coralSoft} fg={colors.coral} onPress={() => router.push('/fundraisers')} />
        <ModuleShortcut icon="calendar" label={t.events} tint={colors.amberSoft} fg={colors.amber} onPress={() => router.push('/events')} />
        <ModuleShortcut icon="plane" label={t.travelers} tint={colors.tealSoft} fg={colors.tealDeep} onPress={() => router.push('/travelers')} />
        <ModuleShortcut icon="heart" label={t.matching} tint={colors.pinkSoft} fg={colors.pink} onPress={() => router.push('/matching')} />
      </View>

      {/* Secondary categories */}
      <View style={[styles.pad, styles.secondaryRow]}>
        {[
          { label: 'Housing', icon: 'home' as IconName, cat: 'housing' },
          { label: 'Jobs', icon: 'briefcase' as IconName, cat: 'jobs' },
          { label: 'Health', icon: 'plus' as IconName, cat: 'health' },
          { label: 'Products', icon: 'gift' as IconName, cat: 'products' },
          { label: 'Advice', icon: 'message' as IconName, cat: 'advice' },
        ].map((c) => (
          <Pressable
            key={c.cat}
            accessibilityRole="button"
            onPress={() => (c.cat === 'products' ? router.push('/products') : router.push({ pathname: '/(tabs)/explore', params: { category: c.cat } }))}
            style={({ pressed }) => [styles.secondaryChip, pressed && { backgroundColor: colors.sand }]}
          >
            <Icon name={c.icon} size={14} color={colors.blue} />
            <Text style={styles.secondaryLabel}>{c.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Recommended */}
      <View style={[styles.pad, { marginTop: spacing.xxl }]}>
        <SectionHeader title="Near you" overline="Recommended" actionLabel={t.seeAll} onAction={() => router.push('/(tabs)/explore')} />
        <ListingCard listing={listings[0]} />
      </View>

      {/* Moments */}
      <View style={[styles.pad, { marginTop: spacing.sm }]}>
        <SectionHeader title={t.moments} actionLabel={t.seeAll} onAction={() => router.push('/moments')} />
        {moments.slice(0, 2).map((m) => (
          <MomentCard key={m.id} moment={m} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  bellDot: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.coral,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 1.4,
    borderColor: colors.tealSoft,
    paddingVertical: 10,
    paddingHorizontal: 12,
    ...shadow.card,
  },
  aiIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCard: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    minHeight: 118,
    ...shadow.card,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  actionTitle: {
    fontFamily: font.bold,
    fontSize: 15,
    letterSpacing: 1.6,
    color: colors.white,
  },
  actionBody: {
    fontFamily: font.regular,
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  shortcutRow: {
    flexDirection: 'row',
    marginTop: spacing.xl,
  },
  shortcut: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
  },
  shortcutIcon: {
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutLabel: {
    fontFamily: font.medium,
    fontSize: 12,
    color: colors.ink,
  },
  secondaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  secondaryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderColor: colors.line,
  },
  secondaryLabel: {
    fontFamily: font.medium,
    fontSize: 12.5,
    color: colors.ink,
  },
});
