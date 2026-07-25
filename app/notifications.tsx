import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { notifications as seed } from '../src/data/mock';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { Icon, type IconName } from '../src/components/Icon';
import { CircleButton, EmptyState } from '../src/components/ui';
import type { AppNotification } from '../src/data/types';

/**
 * Notifications — built to the approved frame `03-notifications 1.png`
 * (390x844):
 *
 *   header   back circle + centred "Notifications" title
 *   unread   76-tall white cards with a border and an unread dot on the right
 *   read     transparent 40-tall rows (icon + text), no card
 *
 * Each row has a circular tinted icon, a bold title, a preview + timestamp, and
 * taps through to its related content. The header stays fixed; the list scrolls.
 */
const REF = { frame: 390, gutter: 20, headerTop: 51, headerToList: 10 };

/** Icon glyph + tint per notification kind. */
const KIND: Record<AppNotification['icon'], { icon: IconName; fg: string; bg: string }> = {
  like: { icon: 'heartFilled', fg: colors.coral, bg: colors.coralSoft },
  answer: { icon: 'message', fg: colors.blue, bg: colors.blueSoft },
  best: { icon: 'check', fg: colors.green, bg: colors.greenSoft },
  event: { icon: 'calendar', fg: colors.ochre, bg: colors.amberSoft },
  join: { icon: 'users', fg: colors.tealDeep, bg: colors.tealSoft },
};

export default function Notifications() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [items, setItems] = useState<AppNotification[]>(seed);
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  const open = (n: AppNotification) => {
    setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)));
    router.push(n.href as never);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home'))} />
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: gutter, paddingTop: v(REF.headerToList), paddingBottom: insets.bottom + v(28), gap: 10 }}
        showsVerticalScrollIndicator={false}
      >
        {items.length === 0 ? (
          <EmptyState icon="bell" title="You’re all caught up" body="Likes, answers and event reminders will show up here." />
        ) : (
          items.map((n) => {
            const k = KIND[n.icon];
            return (
              <Pressable
                key={n.id}
                accessibilityRole="button"
                accessibilityLabel={n.title}
                onPress={() => open(n)}
                style={({ pressed }) => [
                  styles.row,
                  n.unread ? styles.rowUnread : styles.rowRead,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <View style={[styles.iconCircle, { backgroundColor: k.bg }]}>
                  <Icon name={k.icon} size={17} color={k.fg} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.title} numberOfLines={1}>{n.title}</Text>
                  <Text style={styles.preview} numberOfLines={1}>{n.preview} · {n.time}</Text>
                </View>
                {n.unread && <View style={styles.unreadDot} />}
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 8,
  },
  headerTitle: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 17,
  },
  // Unread: a white card with a hairline border.
  rowUnread: {
    backgroundColor: colors.white,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  // Read: a transparent row.
  rowRead: {
    paddingHorizontal: 14,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  title: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  preview: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.muted, marginTop: 2 },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.coral,
    flexShrink: 0,
  },
});
