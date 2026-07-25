import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { listings } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { Avatar, BottomSheet, Button, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

const reportReasons = ['Scam or fraud', 'Inappropriate content', 'Wrong category', 'Spam or duplicate', 'Other'];

/**
 * Listing detail — built to the approved frame `04-listing-detail 1.svg`
 * (390x844):
 *
 *   hero        teal illustration band, y0..260, with a back circle (x20/y52)
 *               and a bookmark circle (x326/y52)
 *   content     cream card overlapping the hero from y236: chip, serif title,
 *               price, meta row, description, amenities
 *   poster card 350x72 at y545 — avatar, name, "Verified member · replies fast",
 *               chevron
 *   footer      a single teal "Message {name}" button (286 wide) at y645 with a
 *               square flag circle (52) on the right — NOT the old 4-item bar.
 */
const REF = {
  frame: 390,
  gutter: 20,
  heroHeight: 260,
  cardTop: 236,
  ctaHeight: 52,
};

export default function ListingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, isSaved, toggleSaved, myPosts } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [reportOpen, setReportOpen] = useState(false);
  const [reported, setReported] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [footerHeight, setFooterHeight] = useState(96);

  const listing = [...myPosts, ...listings].find((l) => l.id === id);
  if (!listing) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Listing not found" body="This post may have been removed." actionLabel="Back to Explore" onAction={() => router.replace('/(tabs)/explore')} />
      </Screen>
    );
  }
  const saved = isSaved(listing.id);
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const posterName = listing.anonymous ? 'Anonymous member' : listing.user.name;

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: footerHeight + 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={{ height: v(REF.heroHeight), backgroundColor: listing.tint, overflow: 'hidden', width: '100%' }}>
          <Illustration name={listing.illustration} width={frameW} height={v(REF.heroHeight)} />
        </View>

        {/* Content card overlapping the hero */}
        <View style={[styles.card, { marginTop: -(v(REF.heroHeight) - REF.cardTop), paddingHorizontal: gutter }]}>
          <View style={styles.chipRow}>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>
                {listing.category[0].toUpperCase() + listing.category.slice(1)} · {listing.kind === 'offer' ? 'Offer' : 'Request'}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{listing.title}</Text>

          {listing.free ? (
            <Text style={[styles.price, { color: colors.green }]}>Free</Text>
          ) : listing.price ? (
            <Text style={styles.price}>{listing.price}<Text style={styles.priceNote}>{listing.priceNote}</Text></Text>
          ) : null}

          <View style={styles.metaRow}>
            <Icon name="mapPin" size={14} color={colors.faint} />
            <Text style={styles.metaText}>{listing.location}</Text>
            {typeof listing.distanceKm === 'number' && (
              <Text style={styles.metaText}>· {listing.distanceKm} km away</Text>
            )}
            <Text style={styles.metaText}>·</Text>
            <Icon name="clock" size={14} color={colors.faint} />
            <Text style={styles.metaText}>{listing.timeAgo} ago</Text>
          </View>

          <Text style={styles.body}>{listing.description}</Text>

          {listing.amenities && (
            <View style={styles.amenities}>
              {listing.amenities.map((a) => (
                <View key={a} style={styles.amenity}>
                  <Icon name="check" size={13} color={colors.teal} />
                  <Text style={styles.amenityLabel}>{a}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Poster card */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View ${posterName}`}
            onPress={() => !listing.anonymous && router.push(`/seller/${listing.user.id}`)}
            style={({ pressed }) => [styles.posterCard, pressed && { opacity: 0.96 }]}
          >
            {listing.anonymous ? (
              <View style={styles.anonAvatar}><Icon name="eye" size={20} color={colors.muted} /></View>
            ) : (
              <Avatar initial={listing.user.initial} color={listing.user.color} size={44} verified={listing.user.verified} />
            )}
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.posterName} numberOfLines={1}>{posterName}</Text>
              <Text style={styles.posterSub} numberOfLines={1}>
                {listing.anonymous
                  ? `Contact via ${listing.anonymousContact ?? 'WhatsApp'}`
                  : `${listing.user.verified ? 'Verified member' : 'Member'} · replies fast`}
              </Text>
            </View>
            {!listing.anonymous && <Icon name="chevronRight" size={18} color={colors.steel} />}
          </Pressable>

          <Pressable
            onPress={() => setReportOpen(true)}
            accessibilityRole="button"
            style={styles.reportLink}
          >
            <Text style={styles.reportLinkLabel}>{reported ? 'Reported — thank you' : 'Report or block'}</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Footer: single message CTA + flag, exactly as the frame draws it. */}
      <View
        style={[styles.footer, { paddingHorizontal: gutter, paddingBottom: Math.max(insets.bottom, 16) }]}
        onLayout={(e) => setFooterHeight(e.nativeEvent.layout.height)}
      >
        <Button
          label={`Message ${listing.anonymous ? 'poster' : listing.user.name.split(' ')[0]}`}
          icon="message"
          onPress={() => router.push(`/chat/${listing.user.id}`)}
          style={{ flex: 1 }}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? t.save : 'Save'}
          onPress={() => toggleSaved(listing.id)}
          style={styles.flagBtn}
        >
          <Icon name={saved ? 'bookmarkFilled' : 'bookmark'} size={20} color={saved ? colors.coral : colors.ink} />
        </Pressable>
      </View>

      {/* Floating hero controls */}
      <View style={[styles.heroControls, { top: insets.top + 12, left: gutter, right: gutter }]} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/explore'))} />
        <CircleButton
          icon={saved ? 'bookmarkFilled' : 'bookmark'}
          color={saved ? colors.coral : colors.ink}
          label="Save"
          onPress={() => toggleSaved(listing.id)}
        />
      </View>

      {/* Report / block sheet */}
      <BottomSheet visible={reportOpen} onClose={() => setReportOpen(false)} title="Report this post">
        {reportReasons.map((r) => (
          <Pressable
            key={r}
            accessibilityRole="button"
            onPress={() => {
              setReported(true);
              setReportOpen(false);
            }}
            style={({ pressed }) => [styles.reportRow, pressed && { backgroundColor: colors.sand }]}
          >
            <Icon name="flag" size={15} color={colors.muted} />
            <Text style={[styles.posterName, { flex: 1 }]}>{r}</Text>
            <Icon name="chevronRight" size={16} color={colors.faint} />
          </Pressable>
        ))}
        <Button
          label={blocked ? 'Member blocked' : `Block ${listing.anonymous ? 'this member' : listing.user.name}`}
          variant="coral"
          icon="x"
          onPress={() => {
            setBlocked(true);
            setReportOpen(false);
          }}
          style={{ marginTop: 16 }}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 22,
  },
  chipRow: { flexDirection: 'row' },
  chip: {
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: radius.chip,
    backgroundColor: colors.tealSoft,
  },
  chipLabel: { fontFamily: font.semibold, fontSize: 11, lineHeight: 14, color: colors.tealInk },
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
    marginTop: 12,
  },
  price: {
    fontFamily: font.serifBold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.coralDeep,
    marginTop: 8,
  },
  priceNote: { fontFamily: font.regular, fontSize: 13, color: colors.muted },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 12,
  },
  metaText: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.muted },
  body: {
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
    marginTop: 18,
  },
  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 18,
  },
  amenity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 34,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  amenityLabel: { fontFamily: font.medium, fontSize: 13, color: colors.ink },
  posterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 72,
    borderRadius: radius.tile,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginTop: 22,
  },
  anonAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterName: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  posterSub: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted, marginTop: 1 },
  reportLink: { alignSelf: 'center', paddingVertical: 8, marginTop: 16 },
  reportLinkLabel: { fontFamily: font.medium, fontSize: 13, color: colors.muted },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    backgroundColor: colors.cream,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  flagBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroControls: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: radius.md,
  },
});
