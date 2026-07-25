import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { reviewsReceived, reviewsGiven, reviewSummary } from '../src/data/mock';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { Icon } from '../src/components/Icon';
import { Avatar, CircleButton, EmptyState } from '../src/components/ui';
import type { Review } from '../src/data/types';

/**
 * Reviews — created to the approved reference `06-reviews 1.png` (390x844).
 * There is no SVG export for this screen, so geometry was measured from the PNG:
 *
 *   header        back circle x20/y52 + centred "Reviews" title
 *   summary card  350x132 at y100 — big serif average, amber stars, count line,
 *                 teal "Received N · Given M" tabs
 *   review cards  350 wide at y248 on a 158 px pitch — name + star rating,
 *                 service · city · date, review text
 *
 * The header stays fixed; only the list scrolls.
 */
const REF = {
  frame: 390,
  gutter: 20,
  headerTop: 51,
  headerToSummary: 0,
  summaryHeight: 132,
  summaryToList: 17,
  cardGap: 16,
};

type Tab = 'received' | 'given';

function Stars({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={size} color={i < Math.round(rating) ? colors.amber : colors.lineStrong} />
      ))}
    </View>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const router = useRouter();
  const body = (
    <>
      <View style={styles.cardTop}>
        <Text style={styles.name} numberOfLines={1}>{review.person.name}</Text>
        <View style={styles.ratingRow}>
          <Stars rating={review.rating} size={14} />
          <Text style={styles.ratingNum}>{review.rating.toFixed(1)}</Text>
        </View>
      </View>
      <Text style={styles.meta} numberOfLines={1}>
        {review.service} · {review.city} · {review.date}
      </Text>
      <Text style={styles.body}>{review.text}</Text>
    </>
  );
  if (!review.href) return <View style={styles.card}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${review.person.name}`}
      onPress={() => router.push(review.href as never)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.96 }]}
    >
      {body}
    </Pressable>
  );
}

export default function Reviews() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [tab, setTab] = useState<Tab>('received');

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const list = tab === 'received' ? reviewsReceived : reviewsGiven;

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton
          icon="chevronLeft"
          label="Back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/profile'))}
        />
        <Text style={styles.headerTitle}>Reviews</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Only this region scrolls */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: gutter, paddingTop: v(REF.headerToSummary), paddingBottom: insets.bottom + v(28) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summary}>
          <Text style={styles.average}>{reviewSummary.average.toFixed(1)}</Text>
          <View style={{ marginTop: 4 }}>
            <Stars rating={reviewSummary.average} size={17} />
          </View>
          <Text style={styles.summaryCount}>Based on {reviewSummary.total} community reviews</Text>
          <View style={styles.tabs}>
            <Pressable accessibilityRole="button" accessibilityState={{ selected: tab === 'received' }} onPress={() => setTab('received')} hitSlop={6}>
              <Text style={[styles.tab, tab === 'received' && styles.tabActive]}>Received {reviewsReceived.length}</Text>
            </Pressable>
            <View style={styles.tabDot} />
            <Pressable accessibilityRole="button" accessibilityState={{ selected: tab === 'given' }} onPress={() => setTab('given')} hitSlop={6}>
              <Text style={[styles.tab, tab === 'given' && styles.tabActive]}>Given {reviewsGiven.length}</Text>
            </Pressable>
          </View>
        </View>

        {/* List */}
        <View style={{ marginTop: v(REF.summaryToList), gap: REF.cardGap }}>
          {list.length === 0 ? (
            <EmptyState
              icon="starOutline"
              title={tab === 'received' ? 'No reviews yet' : 'You haven’t left a review yet'}
              body={
                tab === 'received'
                  ? 'Reviews from people you help will show up here.'
                  : 'After a service, leave a review so the community can trust each other.'
              }
            />
          ) : (
            list.map((r) => <ReviewCard key={r.id} review={r} />)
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
    backgroundColor: colors.cream,
  },
  headerTitle: {
    fontFamily: font.semibold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.ink,
  },
  summary: {
    minHeight: REF.summaryHeight,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  average: {
    fontFamily: font.serifBold,
    fontSize: 38,
    lineHeight: 40,
    color: colors.navy,
  },
  summaryCount: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
    marginTop: 6,
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  tab: {
    fontFamily: font.semibold,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.faint,
  },
  tabActive: {
    color: colors.tealInk,
  },
  tabDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.tealInk,
  },
  card: {
    minHeight: 142,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'center',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.semibold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.ink,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  ratingNum: {
    fontFamily: font.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.amber,
  },
  meta: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 12,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.ink,
    marginTop: 10,
  },
});
