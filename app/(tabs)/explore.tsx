import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { listings as baseListings, categoryMeta } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { ListingCard } from '../../src/components/cards';
import {
  BottomSheet, Button, Chip, ChipRow, CircleButton, EmptyState, LoadingList, Screen, Toggle,
} from '../../src/components/ui';
import type { Kind } from '../../src/data/types';

type Tab = 'all' | 'offer' | 'request';

export default function Explore() {
  const { t, user, myPosts } = useApp();
  const params = useLocalSearchParams<{ category?: string }>();
  const [tab, setTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(params.category ?? null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filters
  const [radiusKm, setRadiusKm] = useState(50);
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
    setRadiusKm(50);
    setMaxPrice(700);
    setVerifiedOnly(false);
    setIncludeAnonymous(true);
    setCategory(null);
  };

  return (
    <Screen padded={false} bottomSpace={20}>
      <View style={styles.pad}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.lg }}>
          <View style={{ flex: 1 }}>
            <Text style={[type.overline, { color: colors.coral, marginBottom: 3 }]}>{t.discover.toUpperCase()}</Text>
            <Text style={type.display}>{t.explore}</Text>
          </View>
          <CircleButton icon="sliders" label={t.filters} onPress={() => setFiltersOpen(true)} />
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Icon name="search" size={18} color={colors.faint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t.search}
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

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {(['all', 'offer', 'request'] as Tab[]).map((k) => (
            <Pressable
              key={k}
              onPress={() => setTab(k)}
              accessibilityRole="button"
              accessibilityState={{ selected: tab === k }}
              style={[styles.tabBtn, tab === k && styles.tabBtnActive]}
            >
              <Text style={[styles.tabLabel, tab === k && styles.tabLabelActive]}>
                {k === 'all' ? t.all : k === 'offer' ? t.offers : t.requests}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Category chips */}
      <ChipRow style={{ paddingLeft: spacing.xl, marginBottom: spacing.lg, flexGrow: 0 }}>
        <Chip label={t.all} selected={!category} onPress={() => setCategory(null)} />
        {categoryMeta.map((c) => (
          <Chip key={c.id} label={c.label} selected={category === c.id} onPress={() => setCategory(category === c.id ? null : c.id)} />
        ))}
      </ChipRow>

      <View style={styles.pad}>
        <View style={styles.countRow}>
          <Text style={type.small}>
            <Text style={{ fontFamily: font.semibold, color: colors.ink }}>{results.length}</Text> {t.resultsNear} {user.city}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="mapPin" size={13} color={colors.blue} />
            <Text style={[type.smallMedium, { color: colors.blue }]}>{t.nearest}</Text>
          </View>
        </View>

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
          results.map((l) => <ListingCard key={l.id} listing={l} />)
        )}
      </View>

      {/* Filters sheet */}
      <BottomSheet visible={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg }}>
          <Text style={[type.title, { flex: 1 }]}>{t.filters}</Text>
          <Pressable onPress={resetFilters} accessibilityRole="button" hitSlop={8}>
            <Text style={[type.smallMedium, { color: colors.coral }]}>{t.reset}</Text>
          </Pressable>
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 50,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.3,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: font.regular,
    fontSize: 14.5,
    color: colors.ink,
    height: '100%',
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
