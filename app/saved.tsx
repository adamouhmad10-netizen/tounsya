import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { events, listings, products } from '../src/data/mock';
import { useApp } from '../src/state/AppState';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { Illustration } from '../src/components/Illustration';
import { Chip, ChipRow, CircleButton, EmptyState } from '../src/components/ui';
import type { IllustrationName } from '../src/data/types';

/**
 * Saved — built to the approved frame `03-saved 1.png` (390x844): centred
 * "Saved" header with a back button, filter chips (All / Housing / Events /
 * Products), then every saved item as a uniform 350x98 row card.
 */
const REF = { frame: 390, gutter: 20, headerTop: 51, headerToChips: 7, chipsToList: 15 };

type Filter = 'All' | 'Housing' | 'Events' | 'Products';

interface SavedRow {
  id: string;
  illustration: IllustrationName;
  tint: string;
  chipLabel: string;
  chipBg: string;
  chipFg: string;
  title: string;
  meta: string;
  price: string;
  free?: boolean;
  href: string;
  kind: Filter;
}

function Row({ row }: { row: SavedRow }) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={row.title}
      onPress={() => router.push(row.href as never)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.95 }]}
    >
      <View style={[styles.thumb, { backgroundColor: row.tint }]}>
        <Illustration name={row.illustration} width={72} height={72} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={styles.topRow}>
          <View style={[styles.chip, { backgroundColor: row.chipBg }]}>
            <Text style={[styles.chipLabel, { color: row.chipFg }]} numberOfLines={1}>{row.chipLabel}</Text>
          </View>
          <Text style={[styles.price, row.free && { color: colors.green }]} numberOfLines={1}>{row.price}</Text>
        </View>
        <Text style={styles.title} numberOfLines={1}>{row.title}</Text>
        <Text style={styles.meta} numberOfLines={1}>{row.meta}</Text>
      </View>
    </Pressable>
  );
}

export default function Saved() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedIds } = useApp();
  const { frameW, v } = useResponsive();
  const [filter, setFilter] = useState<Filter>('All');
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  const rows: SavedRow[] = [
    ...listings
      .filter((l) => savedIds.includes(l.id))
      .map((l): SavedRow => ({
        id: l.id, illustration: l.illustration, tint: l.tint,
        chipLabel: `${l.category[0].toUpperCase() + l.category.slice(1)} · ${l.kind === 'offer' ? 'Offer' : 'Request'}`,
        chipBg: colors.tealSoft, chipFg: colors.tealInk,
        title: l.title, meta: `${l.free ? 'Free' : l.price} · saved`, price: l.free ? 'Free' : (l.price ?? ''), free: l.free,
        href: `/listing/${l.id}`, kind: l.category === 'housing' ? 'Housing' : 'All',
      })),
    ...events
      .filter((e) => savedIds.includes(e.id))
      .map((e): SavedRow => ({
        id: e.id, illustration: e.illustration, tint: e.tint,
        chipLabel: 'Event', chipBg: colors.tealSoft, chipFg: colors.tealInk,
        title: e.title, meta: `${e.weekday} ${e.day} ${e.month} · ${e.city}`, price: e.free ? 'Free' : (e.price ?? ''),
        free: e.free, href: `/event/${e.id}`, kind: 'Events',
      })),
    ...products
      .filter((p) => savedIds.includes(p.id))
      .map((p): SavedRow => ({
        id: p.id, illustration: p.illustration, tint: p.tint,
        chipLabel: 'Product', chipBg: colors.tealSoft, chipFg: colors.tealInk,
        title: p.name, meta: `${p.seller.name} · ${p.city}`, price: p.price,
        href: `/product/${p.id}`, kind: 'Products',
      })),
  ];
  const shown = rows.filter((r) => filter === 'All' || r.kind === filter);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/profile'))} />
        <Text style={styles.headerTitle}>Saved</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + v(28) }}
        showsVerticalScrollIndicator={false}
      >
        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToChips), flexGrow: 0 }}>
          {(['All', 'Housing', 'Events', 'Products'] as Filter[]).map((f) => (
            <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.chipsToList), gap: 11 }}>
          {shown.length === 0 ? (
            <EmptyState
              icon="bookmark"
              title="Nothing saved yet"
              body="Tap the bookmark on any offer, event or product to keep it here."
            />
          ) : (
            shown.map((r) => <Row key={r.id} row={r} />)
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  headerTitle: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 98,
    borderRadius: radius.row,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  thumb: { width: 72, height: 72, borderRadius: radius.thumb, overflow: 'hidden', flexShrink: 0 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: { flexShrink: 1, minWidth: 0, height: 22, justifyContent: 'center', paddingHorizontal: 11, borderRadius: radius.chip },
  chipLabel: { fontFamily: font.semibold, fontSize: 10, lineHeight: 13 },
  price: { marginLeft: 'auto', flexShrink: 0, fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  title: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink, marginTop: 8 },
  meta: { fontFamily: font.regular, fontSize: 12, lineHeight: 16, color: colors.muted, marginTop: 3 },
});
