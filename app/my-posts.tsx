import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { listings, people } from '../src/data/mock';
import { useApp } from '../src/state/AppState';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { Icon } from '../src/components/Icon';
import { Chip, ChipRow, CircleButton, EmptyState } from '../src/components/ui';
import { CommunityPostCard, CommentsSheet } from '../src/components/community';
import { ListingRowCard } from '../src/components/ListingRowCard';
import { BottomNavigation } from '../src/components/BottomNavigation';
import type { CommunityPost, Listing } from '../src/data/types';

/**
 * My Posts — rebuilt to the approved SVG `02-my-posts 1.svg` (390x844):
 *
 *   header   back circle + centred "My posts" at y51
 *   tabs     All / Offers / Requests / Community at y103 (Community active,
 *            coral) — a horizontally scrollable chip row
 *   content  the user's own posts as cards (community posts reuse
 *            CommunityPostCard, which already shows the Edit/Delete ⋯ menu for
 *            owned posts); offers/requests reuse ListingRowCard
 *   hint     a sand bar: "Tap ⋯ on a post to edit or delete it"
 *   nav      the shared bottom navigation, Profile active
 */
const REF = { frame: 390, gutter: 20, headerTop: 51, headerToTabs: 7, tabsToList: 15 };

type Tab = 'All' | 'Offers' | 'Requests' | 'Community';
const TABS: Tab[] = ['All', 'Offers', 'Requests', 'Community'];

export default function MyPosts() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const { communityPosts } = useApp();
  const { tab: tabParam } = useLocalSearchParams<{ tab?: string }>();
  // Opened from "My offers & requests" → All; from "My community posts" → Community.
  const initialTab: Tab = TABS.find((x) => x.toLowerCase() === (tabParam ?? '').toLowerCase()) ?? 'Community';
  const [tab, setTab] = useState<Tab>(initialTab);
  const [sheetPost, setSheetPost] = useState<CommunityPost | null>(null);

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  // The demo account's own content.
  const myCommunity = communityPosts.filter((p) => p.mine);
  const myListings = listings.filter((l) => l.user.id === people.amine.id);
  const myOffers = myListings.filter((l) => l.kind === 'offer');
  const myRequests = myListings.filter((l) => l.kind === 'request');

  const showCommunity = tab === 'All' || tab === 'Community';
  const showOffers = tab === 'All' || tab === 'Offers';
  const showRequests = tab === 'All' || tab === 'Requests';
  const empty =
    (!showCommunity || myCommunity.length === 0) &&
    (!showOffers || myOffers.length === 0) &&
    (!showRequests || myRequests.length === 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/profile'))} />
        <Text style={styles.headerTitle}>My posts</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 88 + insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter tabs — horizontally scrollable */}
        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToTabs), flexGrow: 0 }}>
          {TABS.map((f) => (
            <Chip key={f} label={f} selected={tab === f} onPress={() => setTab(f)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.tabsToList), gap: 12 }}>
          {empty ? (
            <EmptyState
              icon="edit"
              title="Nothing here yet"
              body="Posts you publish show up here, where you can edit or delete them."
            />
          ) : (
            <>
              {showCommunity && myCommunity.map((p) => (
                <CommunityPostCard key={p.id} post={p} preview onOpenComments={setSheetPost} />
              ))}
              {showOffers && myOffers.map((l: Listing) => <ListingRowCard key={l.id} listing={l} />)}
              {showRequests && myRequests.map((l: Listing) => <ListingRowCard key={l.id} listing={l} />)}

              {/* Hint bar */}
              <View style={styles.hint}>
                <Icon name="edit" size={15} color={colors.muted} />
                <Text style={styles.hintText} numberOfLines={1}>Tap ··· on a post to edit or delete it</Text>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Shared bottom navigation, Profile active. */}
      <BottomNavigation activeTab="profile" />

      {sheetPost && <CommentsSheet post={sheetPost} onClose={() => setSheetPost(null)} />}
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
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 48,
    borderRadius: radius.card,
    backgroundColor: colors.sand,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  hintText: { flex: 1, minWidth: 0, fontFamily: font.regular, fontSize: 13.5, lineHeight: 18, color: colors.slate },
});
