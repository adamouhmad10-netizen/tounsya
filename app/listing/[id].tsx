import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { listings } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import {
  Avatar, Badge, BottomSheet, Button, Card, CircleButton, EmptyState, HeaderBar, Screen,
} from '../../src/components/ui';

const reportReasons = ['Scam or fraud', 'Inappropriate content', 'Wrong category', 'Spam or duplicate', 'Other'];

export default function ListingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, isSaved, toggleSaved, myPosts } = useApp();
  const [reportOpen, setReportOpen] = useState(false);
  const [reported, setReported] = useState(false);
  const [blocked, setBlocked] = useState(false);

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

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen padded={false} bottomSpace={120}>
        {/* Hero */}
        <View style={{ height: 240, backgroundColor: listing.tint, marginTop: -60, paddingTop: 60 }}>
          <Illustration name={listing.illustration} width="100%" height={240} background={listing.tint} />
        </View>
        <View style={[styles.pad, { marginTop: -24 }]}>
          <Card style={{ padding: spacing.xl }}>
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: spacing.md }}>
              <Badge kind={listing.kind} />
              <Badge kind="neutral" label={listing.category[0].toUpperCase() + listing.category.slice(1)} />
              {listing.anonymous && <Badge kind="anonymous" />}
            </View>
            <Text style={[type.title, { marginBottom: 8 }]}>{listing.title}</Text>
            {listing.free ? (
              <Text style={[styles.price, { color: colors.green }]}>Free <Text style={type.small}>{listing.priceNote}</Text></Text>
            ) : listing.price ? (
              <Text style={styles.price}>
                {listing.price} <Text style={type.small}>{listing.priceNote}</Text>
              </Text>
            ) : null}
            <View style={[styles.metaRow, { marginTop: spacing.md }]}>
              <Icon name="mapPin" size={14} color={colors.faint} />
              <Text style={type.small}>{listing.location}</Text>
              <Text style={[type.small, { color: colors.faint }]}>·</Text>
              <Icon name="clock" size={14} color={colors.faint} />
              <Text style={type.small}>{listing.timeAgo} ago</Text>
              {typeof listing.distanceKm === 'number' && <Text style={type.small}>· {listing.distanceKm} km</Text>}
            </View>
            {listing.route && (
              <View style={styles.routeBox}>
                <View style={styles.routeStop}>
                  <View style={[styles.routeDot, { backgroundColor: colors.teal }]} />
                  <Text style={type.bodyMedium}>{listing.route.from}</Text>
                </View>
                <View style={styles.routeVLine} />
                <View style={styles.routeStop}>
                  <View style={[styles.routeDot, { backgroundColor: colors.coral }]} />
                  <Text style={type.bodyMedium}>{listing.route.to}</Text>
                  <Text style={[type.small, { marginLeft: 'auto' }]}>{listing.route.date}</Text>
                </View>
              </View>
            )}
          </Card>

          {/* Description */}
          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>Description</Text>
          <Text style={[type.body, { color: colors.ink }]}>{listing.description}</Text>

          {listing.amenities && (
            <>
              <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>Amenities</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {listing.amenities.map((a) => (
                  <View key={a} style={styles.amenity}>
                    <Icon name="check" size={13} color={colors.teal} />
                    <Text style={type.smallMedium}>{a}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* Host / poster */}
          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
            {listing.kind === 'offer' ? 'Offered by' : 'Requested by'}
          </Text>
          {listing.anonymous ? (
            <Card style={{ padding: spacing.lg }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <View style={styles.anonAvatar}>
                  <Icon name="eye" size={20} color={colors.muted} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={type.bodyMedium}>Anonymous member</Text>
                  <Text style={type.caption}>Profile details hidden · contact via {listing.anonymousContact ?? 'WhatsApp'}</Text>
                </View>
              </View>
            </Card>
          ) : (
            <Card style={{ padding: spacing.lg }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <Avatar initial={listing.user.initial} color={listing.user.color} size={48} verified={listing.user.verified} />
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={type.bodyMedium}>{listing.user.name}</Text>
                    {listing.user.verified && <Badge kind="verified" label="Identity verified" />}
                  </View>
                  <Text style={type.caption}>
                    Member since {listing.user.memberSince} · {listing.user.city}
                  </Text>
                </View>
                {typeof listing.user.rating === 'number' && (
                  <View style={{ alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                      <Icon name="star" size={13} color={colors.amber} />
                      <Text style={[type.bodyMedium]}>{listing.user.rating}</Text>
                    </View>
                    <Text style={type.caption}>{t.rating}</Text>
                  </View>
                )}
              </View>
            </Card>
          )}

          <Pressable
            onPress={() => setReportOpen(true)}
            accessibilityRole="button"
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', marginTop: spacing.xl, padding: 8 }}
          >
            <Icon name="flag" size={14} color={colors.muted} />
            <Text style={[type.smallMedium, { color: colors.muted }]}>
              {reported ? 'Reported — thank you' : 'Report or block'}
            </Text>
          </Pressable>
        </View>
      </Screen>

      {/* Sticky actions */}
      <View style={styles.actionBar}>
        <CircleButton
          icon={saved ? 'heartFilled' : 'heart'}
          color={saved ? colors.coral : colors.ink}
          bg={colors.sand}
          size={52}
          label={t.save}
          onPress={() => toggleSaved(listing.id)}
        />
        <CircleButton icon="share" bg={colors.sand} size={52} label={t.share} />
        <Button label={t.chat} icon="message" variant="dark" onPress={() => router.push('/chat/c1')} style={{ flex: 1 }} />
        <Button label={t.whatsapp} icon="whatsapp" variant="success" onPress={() => {}} style={{ flex: 1 }} />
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
            <Text style={[type.bodyMedium, { flex: 1 }]}>{r}</Text>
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
          style={{ marginTop: spacing.lg }}
        />
      </BottomSheet>

      {/* Floating back */}
      <View style={styles.floatingBack} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/explore'))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flexWrap: 'wrap' },
  price: {
    fontFamily: font.serif,
    fontSize: 24,
    color: colors.coralDeep,
  },
  routeBox: {
    marginTop: spacing.lg,
    backgroundColor: colors.cream,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  routeStop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  routeDot: { width: 10, height: 10, borderRadius: 5 },
  routeVLine: {
    width: 2,
    height: 18,
    backgroundColor: colors.lineStrong,
    marginLeft: 4,
    marginVertical: 3,
    borderRadius: 1,
  },
  amenity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  anonAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 26,
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: colors.line,
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 13,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
  floatingBack: {
    position: 'absolute',
    top: 54,
    left: spacing.xl,
  },
});
