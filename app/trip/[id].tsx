import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { trips } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { Avatar, Badge, Button, Card, Chip, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

export default function TripDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useApp();
  const trip = trips.find((x) => x.id === id);

  if (!trip) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Trip not found" actionLabel="Back to travelers" onAction={() => router.replace('/travelers')} />
      </Screen>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen padded={false} bottomSpace={110}>
        <View style={{ height: 190, backgroundColor: colors.tealSoft, marginTop: -60, paddingTop: 60 }}>
          <Illustration name="sunSea" width="100%" height={190} background={colors.tealSoft} />
        </View>

        <View style={styles.pad}>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: spacing.xl, marginBottom: spacing.sm }}>
            <Badge kind={trip.kind} label={trip.kind === 'offer' ? 'Transport · Traveler' : 'Transport · Request'} />
          </View>
          <Text style={[type.title, { marginBottom: 4 }]}>
            {trip.from} → {trip.to} · {trip.kind === 'offer' ? 'space for a small package' : 'transport needed'}
          </Text>
          <Text style={styles.price}>
            {trip.free ? 'Free' : trip.price}
            <Text style={type.small}>  {trip.capacity}</Text>
          </Text>

          {/* Route timeline */}
          <Card style={{ padding: spacing.xl, marginTop: spacing.lg }}>
            <View style={styles.stopRow}>
              <View style={[styles.stopDot, { backgroundColor: colors.teal }]} />
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{trip.from} — {trip.fromAirport}</Text>
                <Text style={type.caption}>Depart · {trip.fromTime}</Text>
              </View>
            </View>
            <View style={styles.stopLine} />
            <View style={styles.stopRow}>
              <View style={[styles.stopDot, { backgroundColor: colors.coral }]} />
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{trip.to} — {trip.toAirport}</Text>
                <Text style={type.caption}>Arrive · {trip.toTime}</Text>
              </View>
            </View>
          </Card>

          {/* Traveler */}
          <Card style={{ padding: spacing.lg, marginTop: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <Avatar initial={trip.traveler.initial} color={trip.traveler.color} size={46} verified={trip.traveler.verified} />
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{trip.traveler.name}</Text>
                <Text style={type.caption}>
                  {trip.traveler.tagline ?? trip.traveler.city}
                  {trip.traveler.deliveries ? ` · ${trip.traveler.deliveries} deliveries` : ''}
                </Text>
              </View>
              {trip.traveler.verified && <Badge kind="verified" />}
            </View>
          </Card>

          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
            {trip.kind === 'offer' ? 'What I can carry' : 'What needs carrying'}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {trip.items.map((i) => (
              <Chip key={i} label={i} small />
            ))}
          </View>

          {trip.note && (
            <View style={styles.noteBox}>
              <Icon name="checkCircle" size={15} color={colors.teal} />
              <Text style={[type.small, { flex: 1 }]}>{trip.note}</Text>
            </View>
          )}
        </View>
      </Screen>

      <View style={styles.actionBar}>
        <Button label={t.chat} icon="message" variant="secondary" onPress={() => router.push('/chat/c2')} style={{ flex: 1 }} />
        <Button label={t.whatsapp} icon="whatsapp" variant="success" onPress={() => {}} style={{ flex: 1 }} />
      </View>

      <View style={styles.floatingBack} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/travelers'))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  price: {
    fontFamily: font.serif,
    fontSize: 24,
    color: colors.green,
    marginTop: 4,
  },
  stopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stopDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  stopLine: {
    width: 2,
    height: 26,
    backgroundColor: colors.lineStrong,
    marginLeft: 5,
    marginVertical: 4,
    borderRadius: 1,
  },
  noteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.tealSoft,
    borderRadius: 14,
    padding: spacing.md,
    marginTop: spacing.lg,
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
  floatingBack: {
    position: 'absolute',
    top: 54,
    left: spacing.xl,
  },
});
