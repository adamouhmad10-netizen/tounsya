import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { listings } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon, type IconName } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { CommentsSheet, postTypeMeta } from '../../src/components/community';
import type { CommunityPost } from '../../src/data/types';

/**
 * Home — built to the approved Figma frame `01-home 1.svg` (390x844).
 *
 * Every number in REF is read off that export with getBBox, so the screen is a
 * reconstruction of the approved composition rather than an interpretation of
 * it. Widths are expressed as a share of the 390 px frame so the same layout
 * holds on every phone size without redesigning it.
 *
 * Frame geometry (x / y / w / h, radius):
 *   greeting       20 /  52 / 175 /  27      serif 26
 *   bell          326 /  52 /  44 /  44  r22, border #EADFC9, dot 8 at 356/54
 *   location row   20 /  86
 *   AI bar         20 / 116 / 350 /  54  r27, border #EADFC9
 *   offer tile     20 / 190 / 169 / 108  r20  #1FA6AE
 *   request tile  201 / 190 / 169 / 108  r20  #102A43
 *   shortcuts      20 / 318 /  80 /  64  r16, pitch 90
 *   "Community"    20 / 407                   serif 21
 *   post card      20 / 482 / 350 / 188  r20
 *   "Recommended"  20 / 688                   serif 21
 *   listing card   20 / 718 / 350 /  96  r18
 *   bottom nav      0 / 756 / 390 /  88       (in app/(tabs)/_layout.tsx)
 */
const REF = {
  frame: 390,
  gutter: 20,
  greetingTop: 49,
  greetingToLocation: 3,
  locationToAi: 14,
  aiHeight: 54,
  aiToTiles: 20,
  tileHeight: 108,
  tileGap: 12,
  tileRadius: 20,
  tilesToShortcuts: 20,
  shortcut: { width: 80, height: 64, radius: 16, gap: 10 },
  shortcutsToSection: 21,
  sectionToPostCard: 52,
  postCard: { height: 188, radius: 20 },
  postCardToSection: 15,
  sectionToListing: 6,
  listing: { height: 96, radius: 18 },
};

const BORDER = colors.border;

const shortcuts: { icon: IconName; label: string; tint: string; fg: string; href: string }[] = [
  { icon: 'gift', label: 'Fundraisers', tint: colors.coralSoft, fg: colors.coralInk, href: '/fundraisers' },
  { icon: 'calendar', label: 'Events', tint: colors.amberSoft, fg: colors.ochre, href: '/events' },
  { icon: 'navigation', label: 'Travelers', tint: colors.blueSoft, fg: colors.blueInk, href: '/travelers' },
  { icon: 'heart', label: 'Matching', tint: colors.pinkSoft, fg: colors.pinkInk, href: '/matching' },
];

/** Section heading + "View all", matching the frame's serif/link pairing. */
function SectionHead({ title, onAction, style }: { title: string; onAction: () => void; style?: object }) {
  return (
    <View style={[styles.sectionRow, style]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Pressable onPress={onAction} accessibilityRole="button" hitSlop={8}>
        <Text style={styles.viewAll}>View all</Text>
      </Pressable>
    </View>
  );
}

/** The single community preview card, laid out to the frame's card geometry. */
function HomePostCard({
  post,
  liked,
  onToggleLike,
  onOpenComments,
  onOpen,
}: {
  post: CommunityPost;
  liked: boolean;
  onToggleLike: () => void;
  onOpenComments: () => void;
  onOpen: () => void;
}) {
  const { t } = useApp();
  const meta = postTypeMeta(t)[post.type];
  const commentCount = post.comments.length;
  return (
    <View style={styles.postCard}>
      <Pressable
        onPress={onOpen}
        accessibilityRole="button"
        accessibilityLabel={`Open post by ${post.person.name}`}
        style={({ pressed }) => [styles.postOpenArea, pressed && { opacity: 0.96 }]}
      >
      <View style={styles.postHeader}>
        <View style={styles.postAvatar}>
          <Text style={styles.postAvatarInitial}>{post.person.initial}</Text>
          {post.person.verified && (
            <View style={styles.postVerified}>
              <Icon name="check" size={9} color={colors.white} strokeWidth={3} />
            </View>
          )}
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.postName} numberOfLines={1}>{post.person.name}</Text>
          <Text style={styles.postMeta} numberOfLines={1}>{post.location} · {post.timeAgo}</Text>
        </View>
        <View style={styles.postDots}>
          <Icon name="moreHorizontal" size={18} color={colors.faint} />
        </View>
      </View>

      <View style={[styles.postBadge, { backgroundColor: meta.bg }]}>
        <Icon name={meta.icon} size={11} color={meta.fg} />
        <Text style={[styles.postBadgeLabel, { color: meta.fg }]}>{meta.label}</Text>
      </View>

      <Text style={styles.postBody} numberOfLines={2}>{post.text}</Text>
      </Pressable>

      <View style={styles.postActions}>
        <Pressable onPress={onToggleLike} accessibilityRole="button" hitSlop={8} style={styles.postAction}>
          <Icon name={liked ? 'heartFilled' : 'heart'} size={16} color={liked ? colors.coral : colors.muted} />
          <Text style={styles.postActionLabel}>{post.likes + (liked ? 1 : 0)}</Text>
        </Pressable>
        <Pressable onPress={onOpenComments} accessibilityRole="button" hitSlop={8} style={styles.postAction}>
          <Icon name="message" size={16} color={colors.muted} />
          <Text style={styles.postActionLabel}>
            {commentCount} {commentCount === 1 ? 'comment' : 'comments'}
          </Text>
        </Pressable>
        <View style={{ flex: 1 }} />
        <Pressable accessibilityRole="button" accessibilityLabel="Share" hitSlop={8}>
          <Icon name="share" size={16} color={colors.muted} />
        </Pressable>
      </View>
    </View>
  );
}

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, t, communityPosts, likedPostIds, toggleLikePost } = useApp();
  const { frameW, v } = useResponsive();
  const [sheetPost, setSheetPost] = useState<CommunityPost | null>(null);

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const scale = frameW / REF.frame;
  const post = communityPosts[0];
  const listing = listings[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, v(REF.greetingTop)),
          paddingHorizontal: gutter,
          // Clears the fixed bottom navigation so nothing hides behind it.
          paddingBottom: 88 + insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.greeting} numberOfLines={1}>
            Ahla, {user.name.split(' ')[0]} 👋
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            onPress={() => router.push('/notifications')}
            style={styles.bell}
          >
            <Icon name="bell" size={18} color={colors.ink} />
            <View style={styles.bellDot} />
          </Pressable>
        </View>

        <View style={[styles.locationRow, { marginTop: v(REF.greetingToLocation) }]}>
          <Icon name="mapPin" size={13} color={colors.coral} />
          <Text style={styles.locationText} numberOfLines={1}>
            {user.city}, {user.country} · detected
          </Text>
        </View>

        {/* Ask Tounsya AI */}
        <Pressable
          onPress={() => router.push('/ai')}
          accessibilityRole="button"
          accessibilityLabel={t.askAI}
          style={({ pressed }) => [styles.aiBar, { marginTop: v(REF.locationToAi) }, pressed && { opacity: 0.92 }]}
        >
          <Icon name="sparkle" size={15} color={colors.coral} />
          <Text style={styles.aiText} numberOfLines={1}>
            Ask Tounsya AI — “find me a room in Paris”
          </Text>
        </Pressable>

        {/* OFFER / REQUEST */}
        <View style={[styles.tileRow, { marginTop: v(REF.aiToTiles) }]}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/create/offer')}
            style={({ pressed }) => [styles.tile, { backgroundColor: colors.teal }, pressed && { opacity: 0.92 }]}
          >
            <View style={styles.tileIcon}>
              <Icon name="gift" size={18} color={colors.white} />
            </View>
            <Text style={styles.tileTitle}>OFFER</Text>
            <Text style={styles.tileBody}>Propose a service</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/create/request')}
            style={({ pressed }) => [styles.tile, { backgroundColor: colors.navy }, pressed && { opacity: 0.92 }]}
          >
            <View style={styles.tileIcon}>
              <Icon name="search" size={18} color={colors.white} />
            </View>
            <Text style={[styles.tileTitle, { color: colors.cream }]}>REQUEST</Text>
            <Text style={[styles.tileBody, { color: colors.cream }]}>Ask for help</Text>
          </Pressable>
        </View>

        {/* Module shortcuts */}
        <View style={[styles.shortcutRow, { marginTop: v(REF.tilesToShortcuts) }]}>
          {shortcuts.map((s) => (
            <Pressable
              key={s.label}
              accessibilityRole="button"
              onPress={() => router.push(s.href as never)}
              style={({ pressed }) => [
                styles.shortcut,
                { backgroundColor: s.tint, height: Math.round(REF.shortcut.height * scale) },
                pressed && { opacity: 0.85 },
              ]}
            >
              <Icon name={s.icon} size={18} color={s.fg} />
              <Text style={[styles.shortcutLabel, { color: s.fg }]} numberOfLines={1}>
                {s.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Community */}
        <SectionHead
          title={t.community}
          onAction={() => router.push('/community')}
          style={{ marginTop: v(REF.shortcutsToSection) }}
        />
        {post && (
          <View style={{ marginTop: v(REF.sectionToPostCard) }}>
            <HomePostCard
              post={post}
              liked={likedPostIds.includes(post.id)}
              onToggleLike={() => toggleLikePost(post.id)}
              onOpenComments={() => setSheetPost(post)}
              onOpen={() => router.push(`/community/${post.id}`)}
            />
          </View>
        )}

        {/* Recommended */}
        <SectionHead
          title="Recommended near you"
          onAction={() => router.push('/(tabs)/explore')}
          style={{ marginTop: v(REF.postCardToSection) }}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/listing/${listing.id}`)}
          style={({ pressed }) => [styles.listingCard, { marginTop: v(REF.sectionToListing) }, pressed && { opacity: 0.95 }]}
        >
          <View style={[styles.listingThumb, { backgroundColor: listing.tint }]}>
            <Illustration name={listing.illustration} width={72} height={72} background={listing.tint} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={styles.listingTopRow}>
              <View style={styles.listingChip}>
                <Text style={styles.listingChipLabel} numberOfLines={1}>
                  Housing · {listing.kind === 'offer' ? 'Offer' : 'Request'}
                </Text>
              </View>
              <Text style={styles.listingPrice}>{listing.price}</Text>
            </View>
            <Text style={styles.listingTitle} numberOfLines={1}>{listing.title}</Text>
            <Text style={styles.listingMeta} numberOfLines={1}>
              {listing.location} · {listing.timeAgo}
            </Text>
          </View>
        </Pressable>
      </ScrollView>

      {sheetPost && <CommentsSheet post={sheetPost} onClose={() => setSheetPost(null)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  // --- header -------------------------------------------------------------
  headerRow: {
    justifyContent: 'center',
  },
  greeting: {
    paddingRight: 56,
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
  },
  bell: {
    position: 'absolute',
    right: 0,
    top: 3,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 1,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.coral,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locationText: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.muted,
  },

  // --- ask AI -------------------------------------------------------------
  aiBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: REF.aiHeight,
    paddingHorizontal: 18,
    // Frame puts the AI label's first glyph at x66.3.

    borderRadius: REF.aiHeight / 2,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
  },
  aiText: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.faint,
  },

  // --- offer / request ----------------------------------------------------
  tileRow: {
    flexDirection: 'row',
    gap: REF.tileGap,
  },
  tile: {
    flex: 1,
    minWidth: 0,
    height: REF.tileHeight,
    borderRadius: REF.tileRadius,
    padding: 16,
  },
  tileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: {
    fontFamily: font.serifBold,
    fontSize: 17,
    lineHeight: 21,
    letterSpacing: 2,
    color: colors.white,
    marginTop: 6,
  },
  tileBody: {
    fontFamily: font.regular,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.white,
    marginTop: 2,
  },

  // --- shortcuts ----------------------------------------------------------
  shortcutRow: {
    flexDirection: 'row',
    gap: REF.shortcut.gap,
  },
  shortcut: {
    flex: 1,
    minWidth: 0,
    borderRadius: REF.shortcut.radius,
    alignItems: 'center',
    paddingTop: 13,
  },
  shortcutLabel: {
    fontFamily: font.medium,
    fontSize: 10,
    lineHeight: 13,
    // Icons grew 16->18; trim the gap by the same 2px so labels stay in place.
    marginTop: 13,
  },

  // --- section headings ---------------------------------------------------
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  sectionTitle: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.serif,
    fontSize: 21.5,
    lineHeight: 27,
    color: colors.ink,
  },
  viewAll: {
    fontFamily: font.medium,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.blue,
  },

  // --- community card -----------------------------------------------------
  postCard: {
    height: REF.postCard.height,
    borderRadius: REF.postCard.radius,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 16,
  },
  postOpenArea: {
    flexGrow: 1,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.tealDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postAvatarInitial: {
    fontFamily: font.serifBold,
    fontSize: 17,
    color: colors.white,
  },
  postVerified: {
    position: 'absolute',
    right: -2,
    bottom: -1,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.green,
    borderWidth: 1.6,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postName: {
    fontFamily: font.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.ink,
  },
  postMeta: {
    fontFamily: font.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.muted,
    marginTop: 2,
  },
  postDots: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  postBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    height: 22,
    paddingHorizontal: 9,
    borderRadius: 11,
    marginTop: 10,
  },
  postBadgeLabel: {
    fontFamily: font.semibold,
    fontSize: 11,
    lineHeight: 14,
  },
  postBody: {
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.ink,
    marginTop: 10,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginTop: 'auto',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  postActionLabel: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 17,
    color: colors.muted,
  },

  // --- recommended listing ------------------------------------------------
  listingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: REF.listing.height,
    borderRadius: REF.listing.radius,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 12,
  },
  listingThumb: {
    width: 72,
    height: 72,
    borderRadius: 14,
    overflow: 'hidden',
  },
  listingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listingChip: {
    flexShrink: 1,
    minWidth: 0,
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: colors.tealSoft,
  },
  listingChipLabel: {
    fontFamily: font.semibold,
    fontSize: 10,
    lineHeight: 14,
    color: colors.tealDeep,
  },
  listingPrice: {
    marginLeft: 'auto',
    fontFamily: font.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
  },
  listingTitle: {
    fontFamily: font.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
    marginTop: 8,
  },
  listingMeta: {
    fontFamily: font.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.muted,
    marginTop: 3,
  },
});
