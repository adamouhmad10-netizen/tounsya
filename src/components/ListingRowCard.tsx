import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { categoryMeta } from '../data/mock';
import { colors, font } from '../theme/tokens';
import { Illustration } from './Illustration';
import type { Listing } from '../data/types';

/**
 * The listing row card, built to the approved frames `01-home 1.svg` (the
 * "Recommended near you" card) and `01-explore 1.svg` (the results list) —
 * both use identical geometry.
 *
 * Frame: card 350x96 r18 with a 1px #EADFC9 border; thumbnail 72x72 r14 inset
 * 12/12; text column starts at x116 (96 from the card's left edge); category
 * chip 22 tall r11 on the same row as the price; title baseline +40 from the
 * card top, meta +62.
 */
const REF = {
  height: 96,
  radius: 18,
  padding: 12,
  thumb: 72,
  thumbRadius: 14,
  columnGap: 12,
};

export function ListingRowCard({ listing }: { listing: Listing }) {
  const router = useRouter();
  const category = categoryMeta.find((c) => c.id === listing.category);
  const isOffer = listing.kind === 'offer';
  // Offers read teal, requests read blue — as the approved frames show.
  const chipBg = isOffer ? colors.tealSoft : colors.blueSoft;
  const chipFg = isOffer ? colors.tealInk : colors.blueInk;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={listing.title}
      onPress={() => router.push(`/listing/${listing.id}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.95 }]}
    >
      <View style={[styles.thumb, { backgroundColor: listing.tint }]}>
        <Illustration
          name={listing.illustration}
          width={REF.thumb}
          height={REF.thumb}
          background={listing.tint}
        />
      </View>

      <View style={styles.column}>
        <View style={styles.topRow}>
          <View style={[styles.chip, { backgroundColor: chipBg }]}>
            <Text style={[styles.chipLabel, { color: chipFg }]} numberOfLines={1}>
              {category?.label ?? listing.category} · {isOffer ? 'Offer' : 'Request'}
            </Text>
          </View>
          <Text style={[styles.price, listing.free && { color: colors.green }]} numberOfLines={1}>
            {listing.free ? 'Free' : listing.price}
          </Text>
        </View>
        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {listing.user.name} · {typeof listing.distanceKm === 'number' ? `${listing.distanceKm} km · ` : ''}
          {listing.timeAgo} ago
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: REF.columnGap,
    height: REF.height,
    borderRadius: REF.radius,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    padding: REF.padding,
  },
  thumb: {
    width: REF.thumb,
    height: REF.thumb,
    borderRadius: REF.thumbRadius,
    flexShrink: 0,
    overflow: 'hidden',
  },
  column: {
    flex: 1,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    flexShrink: 1,
    minWidth: 0,
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 11,
  },
  chipLabel: {
    fontFamily: font.semibold,
    fontSize: 10,
    lineHeight: 13,
  },
  price: {
    marginLeft: 'auto',
    flexShrink: 0,
    fontFamily: font.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
  },
  title: {
    fontFamily: font.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
    marginTop: 4,
  },
  meta: {
    fontFamily: font.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.muted,
    marginTop: 3,
  },
});
