import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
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
    <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl }}>
      <View style={{ alignItems: 'center', width: 44 }}>
        <View style={styles.dateBubble}>
          <Text style={{ fontFamily: font.serif, fontSize: 17, color: colors.white }}>{event.day}</Text>
        </View>
        <Text style={[type.caption, { marginTop: 4, color: colors.coral, fontFamily: font.semibold }]}>{event.month}</Text>
        <View style={styles.timelineLine} />
      </View>
      <Card padded={false} onPress={() => router.push(`/event/${event.id}`)} style={{ flex: 1 }}>
        <View style={{ height: 108, backgroundColor: event.dark ? colors.navy : event.tint }}>
          <Illustration name={event.illustration} width="100%" height={108} background={event.dark ? colors.navy : event.tint} />
        </View>
        <View style={{ padding: spacing.lg }}>
          <Text style={[type.subheading, { marginBottom: 7 }]} numberOfLines={2}>{event.title}</Text>
          <View style={styles.metaRow}>
            <Icon name="clock" size={13} color={colors.faint} />
            <Text style={type.small}>{event.time}</Text>
            <Text style={[type.small, { color: colors.faint }]}>·</Text>
            <Icon name="mapPin" size={13} color={colors.faint} />
            <Text style={[type.small, { flexShrink: 1 }]} numberOfLines={1}>{event.city}</Text>
          </View>
          <View style={[styles.metaRow, { marginTop: 10 }]}>
            <Avatar initial={event.organizer.initial} color={event.organizer.color} size={24} />
            <Text style={[type.small, { flex: 1 }]} numberOfLines={1}>
              {event.organizer.name} · {event.going + (going ? 1 : 0)} going
            </Text>
            <Pressable
              onPress={() => toggleParticipating(event.id)}
              accessibilityRole="button"
              style={[styles.participateBtn, going && { backgroundColor: colors.green }]}
            >
              {going && <Icon name="check" size={13} color={colors.white} strokeWidth={3} />}
              <Text style={{ fontFamily: font.semibold, fontSize: 12.5, color: colors.white }}>
                {going ? 'Going' : 'Participate'}
              </Text>
            </Pressable>
          </View>
        </View>
      </Card>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Fundraiser card
// ---------------------------------------------------------------------------

export function FundraiserCard({ item }: { item: Fundraiser }) {
  const router = useRouter();
  const pct = Math.min(1, item.collected / item.target);
  return (
    <Card onPress={() => router.push(`/fundraiser/${item.id}`)} style={{ marginBottom: spacing.lg }}>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
        {item.official ? <Badge kind="official" label="Official fundraiser" /> : <Badge kind="neutral" label="Community" />}
        {item.organizerVerified && <Badge kind="verified" />}
      </View>
      <Text style={[type.subheading, { marginBottom: 4 }]} numberOfLines={2}>{item.title}</Text>
      <Text style={[type.small, { marginBottom: spacing.md }]}>
        {item.organizer} · {item.city}
      </Text>
      <ProgressBar value={pct} />
      <View style={[styles.metaRow, { marginTop: 10 }]}>
        <Text style={{ fontFamily: font.bold, fontSize: 15, color: colors.ink }}>
          {item.currency}{item.collected.toLocaleString()}
        </Text>
        <Text style={type.small}>of {item.currency}{item.target.toLocaleString()}</Text>
        <View style={{ flex: 1 }} />
        <Icon name="users" size={14} color={colors.faint} />
        <Text style={type.small}>{item.contributors}</Text>
        <Text style={[type.small, { color: colors.faint }]}>·</Text>
        <Text style={type.small}>{item.daysLeft}d left</Text>
      </View>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Trip / traveler route card
// ---------------------------------------------------------------------------

export function TripCard({ trip }: { trip: Trip }) {
  const router = useRouter();
  return (
    <Card onPress={() => router.push(`/trip/${trip.id}`)} style={{ marginBottom: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Badge kind={trip.kind} label={trip.kind === 'offer' ? 'I OFFER TRANSPORT' : 'I NEED TRANSPORT'} />
        {trip.free ? <Badge kind="free" /> : trip.price ? <Badge kind="neutral" label={trip.price} /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <Text style={styles.routeCity}>{trip.from}</Text>
        <View style={styles.routeLine}>
          <View style={styles.routeDot} />
          <View style={styles.routeDash} />
          <Icon name="plane" size={15} color={colors.blue} />
          <View style={styles.routeDash} />
          <View style={[styles.routeDot, { backgroundColor: colors.coral }]} />
        </View>
        <Text style={styles.routeCity}>{trip.to}</Text>
      </View>
      <View style={styles.metaRow}>
        <Avatar initial={trip.traveler.initial} color={trip.traveler.color} size={26} verified={trip.traveler.verified} />
        <Text style={[type.smallMedium, { flexShrink: 1 }]} numberOfLines={1}>{trip.traveler.name}</Text>
        <View style={{ flex: 1 }} />
        <Icon name="calendar" size={13} color={colors.faint} />
        <Text style={type.small}>{trip.date}</Text>
      </View>
      <View style={[styles.metaRow, { marginTop: 8 }]}>
        <Icon name="gift" size={13} color={colors.faint} />
        <Text style={[type.small, { flex: 1 }]} numberOfLines={1}>{trip.capacity} · {trip.items.slice(0, 3).join(', ')}</Text>
      </View>
    </Card>
  );
}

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
  participateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.teal,
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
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
