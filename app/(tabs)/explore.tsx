import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { listings as baseListings, categoryMeta } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { ListingRowCard } from '../../src/components/ListingRowCard';
import {
  BottomSheet, Button, Chip, EmptyState, LoadingList, Toggle,
} from '../../src/components/ui';
import { useResponsive } from '../../src/theme/responsive';
import type { Kind } from '../../src/data/types';

type Tab = 'all' | 'offer' | 'request';

/**
 * Explore — built to the approved Figma frame `01-explore 1.svg` (390x844):
 * serif title with a filter button at x326/y44, a 350x50 r25 search field at
 * y100, the location scope row with a "Change" link, then the results list of
 * 350x96 cards on a 108 px pitch.
 *
 * The frame carries no inline kind tabs and no category chip row, so those
 * controls live in the filter sheet the funnel button opens — the filtering
 * itself is unchanged.
 */
const REF = {
  frame: 390,
  gutter: 20,
  titleTop: 52,
  titleToSearch: 9,
  searchHeight: 50,
  searchToScope: 16,
  scopeToList: 73,
  cardGap: 12,
};

const BORDER = colors.border;

export default function Explore() {
  const { t, user, myPosts } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const params = useLocalSearchParams<{ category?: string }>();
  const [tab, setTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(params.category ?? null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filters
  const [radiusKm, setRadiusKm] = useState(10);
  const [maxPrice, setMaxPrice] = useState(700);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [includeAnonymous, setIncludeAnonymous] = useState(true);

  useEffect(() => {
    setCategory(params.category ?? null);
  }, [params.category]);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(id);
  }, []);

  const all = useMemo(() => [...myPosts, ...baseListings], [myPosts]);

  const results = useMemo(() => {
    return all.filter((l) => {
      if (tab !== 'all' && l.kind !== (tab as Kind)) return false;
      if (category && l.category !== category) return false;
      if (verifiedOnly && (!l.user.verified || l.anonymous)) return false;
      if (!includeAnonymous && l.anonymous) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!`${l.title} ${l.city} ${l.location} ${l.description}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [all, tab, category, query, verifiedOnly, includeAnonymous]);

  const resetFilters = () => {
    setRadiusKm(10);
    setMaxPrice(700);
    setVerifiedOnly(false);
    setIncludeAnonymous(true);
    setCategory(null);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, v(REF.titleTop)),
          paddingHorizontal: gutter,
          paddingBottom: 88 + insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>{t.explore}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.filters}
            onPress={() => setFiltersOpen(true)}
            style={styles.filterBtn}
          >
            <Icon name="filter" size={17} color={colors.ink} />
          </Pressable>
        </View>

        {/* Search */}
        <View style={[styles.searchBox, { marginTop: v(REF.titleToSearch) }]}>
          <Icon name="search" size={16} color={colors.faint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search offers, events, people…"
            placeholderTextColor={colors.faint}
            style={styles.searchInput}
            accessibilityLabel={t.search}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityRole="button" accessibilityLabel="Clear search">
              <Icon name="x" size={16} color={colors.faint} />
            </Pressable>
          )}
        </View>

        {/* Location scope */}
        <View style={[styles.scopeRow, { marginTop: v(REF.searchToScope) }]}>
          <Icon name="mapPin" size={13} color={colors.coral} />
          <Text style={styles.scopeText} numberOfLines={1}>
            {user.city} · within {radiusKm} km
          </Text>
          <Pressable onPress={() => setFiltersOpen(true)} accessibilityRole="button" hitSlop={8}>
            <Text style={styles.changeLink}>Change</Text>
          </Pressable>
        </View>

        {/* Results */}
        <View style={{ marginTop: v(REF.scopeToList), gap: REF.cardGap }}>
          {loading ? (
            <LoadingList rows={3} />
          ) : results.length === 0 ? (
            <EmptyState
              title="Nothing here yet"
              body="Try widening your filters, or post a request — the community usually answers within hours."
              actionLabel="Reset filters"
              onAction={resetFilters}
            />
          ) : (
            results.map((l) => <ListingRowCard key={l.id} listing={l} />)
          )}
        </View>
      </ScrollView>

      {/* Filters sheet */}
      <BottomSheet visible={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg }}>
          <Text style={[type.title, { flex: 1 }]}>{t.filters}</Text>
          <Pressable onPress={resetFilters} accessibilityRole="button" hitSlop={8}>
            <Text style={[type.smallMedium, { color: colors.coral }]}>{t.reset}</Text>
          </Pressable>
        </View>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Type</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl }}>
          {(['all', 'offer', 'request'] as Tab[]).map((k) => (
            <Chip
              key={k}
              label={k === 'all' ? t.all : k === 'offer' ? t.offers : t.requests}
              small
              selected={tab === k}
              onPress={() => setTab(k)}
            />
          ))}
        </View>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>{t.category}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.xl }}>
          {categoryMeta.slice(0, 6).map((c) => (
            <Chip key={c.id} label={c.label} small selected={category === c.id} onPress={() => setCategory(category === c.id ? null : c.id)} />
          ))}
        </View>

        <View style={styles.sliderHeader}>
          <Text style={type.overline}>{t.distance}</Text>
          <Text style={type.smallMedium}>within {radiusKm} km</Text>
        </View>
        <View style={styles.sliderTrackWrap}>
          {[5, 10, 20, 30, 50].map((v) => (
            <Pressable key={v} onPress={() => setRadiusKm(v)} accessibilityRole="button" style={styles.sliderStop}>
              <View style={[styles.sliderDot, radiusKm >= v && { backgroundColor: colors.teal }]} />
              <Text style={type.caption}>{v}</Text>
            </Pressable>
          ))}
        </View>

        <View style={[styles.sliderHeader, { marginTop: spacing.lg }]}>
          <Text style={type.overline}>{t.priceRange}</Text>
          <Text style={type.smallMedium}>€0 – €{maxPrice}</Text>
        </View>
        <View style={styles.sliderTrackWrap}>
          {[100, 300, 500, 700, 1000].map((v) => (
            <Pressable key={v} onPress={() => setMaxPrice(v)} accessibilityRole="button" style={styles.sliderStop}>
              <View style={[styles.sliderDot, maxPrice >= v && { backgroundColor: colors.coral }]} />
              <Text style={type.caption}>{v}</Text>
            </Pressable>
          ))}
        </View>

        <View style={[styles.toggleRow, { marginTop: spacing.xl }]}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium}>{t.verifiedOnly}</Text>
            <Text style={type.caption}>{t.verifiedOnlyHint}</Text>
          </View>
          <Toggle value={verifiedOnly} onChange={setVerifiedOnly} />
        </View>
        <View style={styles.toggleRow}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium}>{t.includeAnonymous}</Text>
            <Text style={type.caption}>{t.includeAnonymousHint}</Text>
          </View>
          <Toggle value={includeAnonymous} onChange={setIncludeAnonymous} />
        </View>

        <Button
          label={`${t.showResults} (${results.length})`}
          onPress={() => setFiltersOpen(false)}
          style={{ marginTop: spacing.xl }}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    justifyContent: 'center',
  },
  title: {
    paddingRight: 56,
    fontFamily: font.serifBold,
    fontSize: 30,
    lineHeight: 38,
    color: colors.ink,
  },
  filterBtn: {
    position: 'absolute',
    right: 0,
    top: -8,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: REF.searchHeight,
    borderRadius: REF.searchHeight / 2,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 18,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 13.5,
    color: colors.ink,
    height: '100%',
  },
  scopeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scopeText: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
  },
  changeLink: {
    fontFamily: font.medium,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.blue,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.sand,
    borderRadius: radius.pill,
    padding: 4,
    marginBottom: spacing.md,
  },
  tabBtn: {
    flex: 1,
    height: 38,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: colors.navy,
  },
  tabLabel: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: colors.muted,
  },
  tabLabelActive: {
    color: colors.onDark,
    fontFamily: font.semibold,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sliderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  sliderTrackWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1.2,
    borderColor: colors.line,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  sliderStop: {
    alignItems: 'center',
    gap: 4,
    minWidth: 40,
  },
  sliderDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.sand,
    borderWidth: 1.4,
    borderColor: colors.lineStrong,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 10,
  },
});
