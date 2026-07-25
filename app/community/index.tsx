import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import type { CommunityPost } from '../../src/data/types';
import { CommunityPostCard, CommentsSheet, communityFilters, type CommunityFilter } from '../../src/components/community';
import { Chip, ChipRow, EmptyState } from '../../src/components/ui';
import { PageHeader, PAGE_HEADER_REF } from '../../src/components/PageHeader';

/**
 * Community feed — built to the approved frame `03-community-feed 1.svg`
 * (390x844): shared page header ("TOGETHER" / "Community") with a "+" action,
 * filter chips at y189, then community post cards from y245.
 */
const REF = { frame: 390, gutter: 20, headerToChips: 14, chipsToList: 17 };

export default function Community() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const { t, communityPosts } = useApp();
  const [filter, setFilter] = useState<CommunityFilter>('all');
  const [sheetPost, setSheetPost] = useState<CommunityPost | null>(null);

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const list = communityPosts.filter((p) => filter === 'all' || p.type === filter);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: Math.max(insets.top, v(PAGE_HEADER_REF.top)), paddingBottom: 88 + insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: gutter }}>
          <PageHeader
            eyebrow="TOGETHER"
            title={t.community}
            action={{ icon: 'plus', label: t.communityPost, onPress: () => router.push('/create/post') }}
          />
        </View>

        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToChips), flexGrow: 0 }}>
          {communityFilters.map((f) => (
            <Chip key={f.id} label={f.label} selected={filter === f.id} onPress={() => setFilter(f.id)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.chipsToList) }}>
          {list.length === 0 ? (
            <EmptyState
              icon="message"
              title="Nothing here yet"
              body="Be the first to share something with the community."
              actionLabel={t.communityPost}
              onAction={() => router.push('/create/post')}
            />
          ) : (
            list.map((p) => <CommunityPostCard key={p.id} post={p} preview onOpenComments={setSheetPost} />)
          )}
        </View>
      </ScrollView>

      {sheetPost && <CommentsSheet post={sheetPost} onClose={() => setSheetPost(null)} />}
    </View>
  );
}
