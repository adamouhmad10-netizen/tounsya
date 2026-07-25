import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, font, radius, spacing, type } from '../theme/tokens';
import type { EventItem, Fundraiser, Listing, Moment, Product, Trip } from '../data/types';
import { useApp } from '../state/AppState';
import { Icon } from './Icon';
import { Illustration } from './Illustration';
import { Avatar, Badge, Card, ProgressBar } from './ui';

// ---------------------------------------------------------------------------
// Listing card (Explore, Housing, Home)
// ---------------------------------------------------------------------------

export function ListingCard({ listing, compact }: { listing: Listing; compact?: boolean }) {
  const router = useRouter();
  const { isSaved, toggleSaved } = useApp();
  const saved = isSaved(listing.id);

  return (
    <Card padded={false} onPress={() => router.push(`/listing/${listing.id}`)} style={{ marginBottom: spacing.lg }}>
      <View style={{ height: compact ? 96 : 132, backgroundColor: listing.tint }}>
        <Illustration name={listing.illustration} width="100%" height={compact ? 96 : 132} background={listing.tint} />
        <View style={{ position: 'absolute', top: 12, left: 12, flexDirection: 'row', gap: 6 }}>
          <Badge kind={listing.kind} />
          {listing.anonymous && <Badge kind="anonymous" />}
          {listing.free && <Badge kind="free" />}
        </View>
        <Pressable
          onPress={() => toggleSaved(listing.id)}
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove from saved' : 'Save listing'}
          hitSlop={8}
          style={styles.saveButton}
        >
          <Icon name={saved ? 'heartFilled' : 'heart'} size={17} color={saved ? colors.coral : colors.ink} />
        </Pressable>
      </View>
      <View style={{ padding: spacing.lg }}>
        <Text style={[type.subheading, { marginBottom: 6 }]} numberOfLines={2}>
          {listing.title}
        </Text>
        <View style={styles.metaRow}>
          {!listing.anonymous ? (
            <>
              <Text style={type.smallMedium} numberOfLines={1}>{listing.user.name}</Text>
              {listing.user.verified && <Icon name="shieldCheck" size={14} color={colors.green} />}
              <Text style={[type.small, { color: colors.faint }]}>·</Text>
            </>
          ) : (
            <>
              <Text style={type.smallMedium}>Anonymous member</Text>
              <Text style={[type.small, { color: colors.faint }]}>·</Text>
            </>
          )}
          <Icon name="mapPin" size={13} color={colors.faint} />
          <Text style={[type.small, { flexShrink: 1 }]} numberOfLines={1}>{listing.location}</Text>
        </View>
        <View style={[styles.metaRow, { marginTop: 8 }]}>
          <Icon name="clock" size={13} color={colors.faint} />
          <Text style={type.small}>{listing.timeAgo} ago</Text>
          {typeof listing.distanceKm === 'number' && (
            <Text style={type.small}>· {listing.distanceKm} km</Text>
          )}
          <View style={{ flex: 1 }} />
          {listing.free ? (
            <Text style={[styles.price, { color: colors.green }]}>Free</Text>
          ) : listing.price ? (
            <Text style={styles.price}>
              {listing.price}
              {listing.priceNote ? <Text style={type.small}> {listing.priceNote}</Text> : null}
            </Text>
          ) : null}
        </View>
      </View>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Event card (timeline)
// ---------------------------------------------------------------------------

export function EventCard({ event }: { event: EventItem }) {
  const router = useRouter();
  const { participating, toggleParticipating } = useApp();
  const going = participating.includes(event.id);
  return (
    <View style={evStyles.row}>
      {/* Left rail: date bubble + timeline line, as the frame draws it. */}
      <View style={evStyles.rail}>
        <View style={evStyles.bubble}>
          <Text style={evStyles.bubbleDay}>{event.day}</Text>
        </View>
        <Text style={evStyles.bubbleMonth}>{event.month}</Text>
        <View style={evStyles.timeline} />
      </View>

      <View style={evStyles.card}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={event.title}
          onPress={() => router.push(`/event/${event.id}`)}
          style={({ pressed }) => pressed && { opacity: 0.97 }}
        >
        <View style={{ height: 96, backgroundColor: event.dark ? colors.navy : event.tint }}>
          <Illustration name={event.illustration} width="100%" height={96} background={event.dark ? colors.navy : event.tint} />
        </View>
        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
          <Text style={evStyles.title} numberOfLines={2}>{event.title}</Text>
          <View style={evStyles.meta}>
            <Icon name="clock" size={14} color={colors.faint} />
            <Text style={evStyles.metaText}>{event.time}</Text>
            <Text style={[evStyles.metaText, { color: colors.faint }]}>·</Text>
            <Icon name="mapPin" size={14} color={colors.faint} />
            <Text style={[evStyles.metaText, { flexShrink: 1 }]} numberOfLines={1}>{event.city}</Text>
          </View>
          <View style={[evStyles.meta, { marginTop: 10 }]}>
            <Avatar initial={event.organizer.initial} color={event.organizer.color} size={22} />
            <Text style={[evStyles.metaText, { flex: 1, minWidth: 0 }]} numberOfLines={1}>{event.organizer.name}</Text>
            <Icon name="users" size={14} color={colors.faint} />
            <Text style={evStyles.metaText}>{event.going + (going ? 1 : 0)} going</Text>
          </View>
        </View>
        </Pressable>
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <Pressable
            onPress={() => toggleParticipating(event.id)}
            accessibilityRole="button"
            accessibilityLabel={going ? 'Cancel participation' : 'Participate'}
            style={({ pressed }) => [
              evStyles.cta,
              { backgroundColor: going ? colors.green : colors.coral },
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={evStyles.ctaLabel} numberOfLines={1}>{going ? 'Going' : 'Participate'}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const evStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  rail: { width: 40, alignItems: 'center' },
  bubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleDay: { fontFamily: font.serifBold, fontSize: 16, color: colors.white },
  bubbleMonth: {
    fontFamily: font.semibold,
    fontSize: 10,
    letterSpacing: 0.6,
    color: colors.coral,
    marginTop: 4,
  },
  timeline: { flex: 1, width: 1.4, backgroundColor: colors.lineStrong, marginTop: 8, borderRadius: 1 },
  card: {
    flex: 1,
    minWidth: 0,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  title: { fontFamily: font.semibold, fontSize: 17, lineHeight: 23, color: colors.ink },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
  metaText: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted },
  cta: {
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  ctaLabel: { fontFamily: font.semibold, fontSize: 14, color: colors.white },
});

// ---------------------------------------------------------------------------
// Fundraiser card
// ---------------------------------------------------------------------------

export function FundraiserCard({ item }: { item: Fundraiser }) {
  const router = useRouter();
  const pct = Math.min(1, item.collected / item.target);
  const official = item.official;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={() => router.push(`/fundraiser/${item.id}`)}
      style={({ pressed }) => [frStyles.card, pressed && { opacity: 0.96 }]}
    >
      <View style={[frStyles.tag, { backgroundColor: official ? colors.tealSoft : colors.amberSoft }]}>
        <Text style={[frStyles.tagLabel, { color: official ? colors.tealInk : colors.ochre }]}>
          {official ? 'Official' : 'Community'}
        </Text>
      </View>
      <Text style={frStyles.title} numberOfLines={2}>{item.title}</Text>
      <Text style={frStyles.org} numberOfLines={1}>
        {official ? 'Verified organizer' : 'Community fundraiser'} · {item.city}
      </Text>
      <View style={frStyles.track}>
        <View style={[frStyles.fill, { width: `${Math.round(pct * 100)}%` }]} />
      </View>
      <View style={frStyles.footer}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={frStyles.raised} numberOfLines={1}>
            {item.currency}{item.collected.toLocaleString()} raised
          </Text>
          <Text style={frStyles.sub} numberOfLines={1}>
            {item.contributors} donors · {item.daysLeft} days left
          </Text>
        </View>
        <Text style={frStyles.goal} numberOfLines={1}>
          of {item.currency}{item.target.toLocaleString()}
        </Text>
      </View>
    </Pressable>
  );
}

const frStyles = StyleSheet.create({
  card: {
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
  },
  tag: {
    alignSelf: 'flex-start',
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: radius.chip,
  },
  tagLabel: { fontFamily: font.semibold, fontSize: 10, lineHeight: 13 },
  title: {
    fontFamily: font.semibold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.ink,
    marginTop: 10,
  },
  org: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
    marginTop: 4,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.sand,
    marginTop: 14,
    overflow: 'hidden',
  },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.coral },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  raised: {
    fontFamily: font.bold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.coralDeep,
  },
  sub: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 2,
  },
  goal: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
  },
});

// ---------------------------------------------------------------------------
// Trip / traveler route card
// ---------------------------------------------------------------------------

export function TripCard({ trip }: { trip: Trip }) {
  const router = useRouter();
  const isOffer = trip.kind === 'offer';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${trip.from} to ${trip.to}`}
      onPress={() => router.push(`/trip/${trip.id}`)}
      style={({ pressed }) => [tripStyles.card, pressed && { opacity: 0.96 }]}
    >
      <View style={tripStyles.head}>
        <Avatar initial={trip.traveler.initial} color={trip.traveler.color} size={40} verified={trip.traveler.verified} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={tripStyles.name} numberOfLines={1}>{trip.traveler.name}</Text>
          <Text style={tripStyles.date} numberOfLines={1}>{trip.date}</Text>
        </View>
        <View style={[tripStyles.kind, { backgroundColor: isOffer ? colors.amberSoft : colors.blueSoft }]}>
          <Text style={[tripStyles.kindLabel, { color: isOffer ? colors.ochre : colors.blueInk }]}>
            {isOffer ? 'Traveler' : 'Request'}
          </Text>
        </View>
      </View>

      <View style={tripStyles.route}>
        <Text style={tripStyles.city} numberOfLines={1}>{trip.from}</Text>
        <View style={tripStyles.line}>
          <View style={tripStyles.dot} />
          <View style={tripStyles.dash} />
          <Icon name="navigation" size={16} color={colors.coral} />
          <View style={tripStyles.dash} />
          <View style={[tripStyles.dot, { backgroundColor: colors.coral }]} />
        </View>
        <Text style={[tripStyles.city, { textAlign: 'right' }]} numberOfLines={1}>{trip.to}</Text>
      </View>

      <Text style={tripStyles.desc}>
        {trip.capacity}{trip.free ? ' · Free' : trip.price ? ` · ${trip.price}` : ''}
      </Text>
    </Pressable>
  );
}

const tripStyles = StyleSheet.create({
  card: {
    // minHeight (not a fixed height) so the description line is never clipped
    // vertically if it needs a second row; 120 matches the frame at 390.
    minHeight: 120,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    fontFamily: font.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  },
  date: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
  },
  kind: {
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: radius.chip,
  },
  kindLabel: {
    fontFamily: font.semibold,
    fontSize: 10,
    lineHeight: 13,
  },
  route: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  city: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
  },
  line: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.tealInk },
  dash: { flex: 1, height: 1.4, backgroundColor: colors.lineStrong, borderRadius: 1 },
  desc: {
    // Uses the full row width and wraps rather than clipping. No maxWidth,
    // no overflow — typography/colour/spacing unchanged from the frame.
    flexShrink: 1,
    minWidth: 0,
    flexWrap: 'wrap',
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 10,
  },
});

// ---------------------------------------------------------------------------
// Product card (2-col grid)
// ---------------------------------------------------------------------------

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  return (
    <Card padded={false} onPress={() => router.push(`/product/${product.id}`)} style={{ flex: 1 }}>
      <View style={{ height: 104, backgroundColor: product.tint }}>
        <Illustration name={product.illustration} width="100%" height={104} background={product.tint} />
      </View>
      <View style={{ padding: spacing.md }}>
        <Text style={[type.smallMedium, { color: colors.ink, marginBottom: 5 }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.metaRow}>
          <Text style={{ fontFamily: font.bold, fontSize: 14.5, color: colors.ink }}>{product.price}</Text>
          <View style={{ flex: 1 }} />
          <Icon name="star" size={12} color={colors.amber} />
          <Text style={type.caption}>{product.rating}</Text>
        </View>
        <Text style={[type.caption, { marginTop: 4 }]} numberOfLines={1}>
          {product.seller.name} · {product.city}
        </Text>
      </View>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Moment card
// ---------------------------------------------------------------------------

export function MomentCard({ moment }: { moment: Moment }) {
  const { isSaved, toggleSaved } = useApp();
  const liked = isSaved(moment.id);
  return (
    <Card padded={false} style={{ marginBottom: spacing.lg }}>
      <View style={{ padding: spacing.lg, paddingBottom: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Avatar initial={moment.person.initial} color={moment.person.color} size={36} verified={moment.person.verified} />
        <View style={{ flex: 1 }}>
          <Text style={type.bodyMedium}>{moment.person.name}</Text>
          <Text style={type.caption}>{moment.person.city} · {moment.timeAgo}</Text>
        </View>
        <Icon name="moreHorizontal" size={18} color={colors.faint} />
      </View>
      <View style={{ height: 120, backgroundColor: moment.tint }}>
        <Illustration name={moment.illustration} width="100%" height={120} background={moment.tint} />
      </View>
      <View style={{ padding: spacing.lg }}>
        <Text style={type.body}>{moment.text}</Text>
        <Pressable
          onPress={() => toggleSaved(moment.id)}
          accessibilityRole="button"
          style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 }}
        >
          <Icon name={liked ? 'heartFilled' : 'heart'} size={17} color={liked ? colors.coral : colors.muted} />
          <Text style={type.smallMedium}>{moment.likes + (liked ? 1 : 0)}</Text>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  saveButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: {
    fontFamily: font.bold,
    fontSize: 15.5,
    color: colors.ink,
  },
  dateBubble: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: {
    flex: 1,
    width: 2,
    borderRadius: 1,
    backgroundColor: colors.lineStrong,
    marginTop: 6,
  },
  eventTitle: {
    fontFamily: font.semibold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.ink,
    marginBottom: 8,
  },
  eventMeta: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  participateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.teal,
    minHeight: 46,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    marginTop: 12,
    width: '100%',
  },
  routeCity: {
    fontFamily: font.serif,
    fontSize: 18,
    color: colors.ink,
  },
  routeLine: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.teal,
  },
  routeDash: {
    flex: 1,
    height: 1.6,
    backgroundColor: colors.lineStrong,
    borderRadius: 1,
  },
});
