import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { trips } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon } from '../../src/components/Icon';
import { Avatar, Button, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

/**
 * Trip detail — built to the approved frame `02-trip-detail 1.png` (390x844):
 *
 *   header        back circle + centred "Trip" title
 *   route card    navy 350x150 at y110 — "Paris → Tunis" serif, date/airline,
 *                 a dashed route line (teal dot → coral send arrow), terminals
 *   capacity card white 350x86 at y279 — teal briefcase, "Up to 5 kg available",
 *                 subtitle, green "Free" badge
 *   traveler row  avatar + name + "Verified · N deliveries · ★ rating"
 *   description   two lines of the traveler's note
 *   actions       teal "Send a message" + white "Contact on WhatsApp"
 */
const REF = { frame: 390, gutter: 20, headerTop: 51 };

export default function TripDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const trip = trips.find((x) => x.id === id);

  if (!trip) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Trip not found" actionLabel="Back to travelers" onAction={() => router.replace('/travelers')} />
      </Screen>
    );
  }

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const depTime = trip.fromTime.replace(/^[A-Za-z]{3}\s\d+\s[A-Za-z]+,?\s*/, '');
  const arrTime = trip.toTime.replace(/^[A-Za-z]{3}\s\d+\s[A-Za-z]+,?\s*/, '');

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton icon="chevronLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/travelers'))} />
        <Text style={styles.headerTitle}>Trip</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: insets.bottom + v(24) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Route card */}
        <View style={styles.routeCard}>
          <Text style={styles.route}>{trip.from} → {trip.to}</Text>
          <Text style={styles.routeSub}>{trip.date} · departs {depTime}</Text>
          <View style={styles.line}>
            <View style={styles.lineDot} />
            <View style={styles.lineDash} />
            <Icon name="navigation" size={18} color={colors.coral} />
          </View>
          <View style={styles.terminals}>
            <Text style={styles.terminal} numberOfLines={1}>{trip.fromAirport} · {trip.from}</Text>
            <Text style={[styles.terminal, { textAlign: 'right' }]} numberOfLines={1}>{trip.toAirport} · arrives {arrTime}</Text>
          </View>
        </View>

        {/* Capacity */}
        <View style={styles.capacityCard}>
          <View style={styles.capacityIcon}>
            <Icon name="briefcase" size={18} color={colors.tealDeep} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.capacityTitle} numberOfLines={1}>{trip.capacity[0].toUpperCase() + trip.capacity.slice(1)} available</Text>
            <Text style={styles.capacitySub} numberOfLines={1}>
              {trip.items.slice(0, 2).join(' & ')} · {trip.free ? 'Free' : trip.price}
            </Text>
          </View>
          {trip.free && (
            <View style={styles.freeBadge}>
              <Text style={styles.freeBadgeLabel}>Free</Text>
            </View>
          )}
        </View>

        {/* Traveler */}
        <View style={styles.travelerRow}>
          <Avatar initial={trip.traveler.initial} color={trip.traveler.color} size={46} verified={trip.traveler.verified} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.travelerName} numberOfLines={1}>{trip.traveler.name}</Text>
            <Text style={styles.travelerMeta} numberOfLines={1}>
              {trip.traveler.verified ? 'Verified' : 'Member'}
              {trip.traveler.deliveries ? ` · ${trip.traveler.deliveries} deliveries` : ''}
              {typeof trip.traveler.rating === 'number' ? ` · ★ ${trip.traveler.rating}` : ''}
            </Text>
          </View>
        </View>

        {trip.note && <Text style={styles.description}>{trip.note}</Text>}

        <Button
          label="Send a message"
          icon="message"
          onPress={() => router.push(`/chat/${trip.traveler.id}`)}
          style={{ marginTop: v(40) }}
        />
        <Button
          label="Contact on WhatsApp"
          variant="secondary"
          icon="phone"
          onPress={() => {}}
          style={{ marginTop: v(12) }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
  },
  headerTitle: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
  routeCard: {
    borderRadius: radius.card,
    backgroundColor: colors.navy,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  route: { fontFamily: font.serifBold, fontSize: 24, lineHeight: 30, color: colors.white },
  routeSub: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.onDarkMuted, marginTop: 6 },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
  },
  lineDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.teal },
  lineDash: {
    flex: 1,
    height: 0,
    borderTopWidth: 1.4,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.45)',
  },
  terminals: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 10,
  },
  terminal: { flex: 1, minWidth: 0, fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.onDarkMuted },
  capacityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 86,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    marginTop: 20,
  },
  capacityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capacityTitle: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  capacitySub: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted, marginTop: 2 },
  freeBadge: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: radius.chip,
    backgroundColor: colors.greenSoft,
  },
  freeBadgeLabel: { fontFamily: font.semibold, fontSize: 12, color: colors.green },
  travelerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 22,
  },
  travelerName: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
  travelerMeta: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.muted, marginTop: 2 },
  description: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.ink,
    marginTop: 20,
  },
});
