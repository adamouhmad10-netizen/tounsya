import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { events } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { Avatar, Badge, Button, Card, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, participating, toggleParticipating, isSaved, toggleSaved } = useApp();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Event not found" actionLabel="Back to events" onAction={() => router.replace('/events')} />
      </Screen>
    );
  }

  const going = participating.includes(event.id);
  const saved = isSaved(event.id);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen padded={false} bottomSpace={110}>
        <View style={{ height: 220, backgroundColor: event.dark ? colors.navy : event.tint, marginTop: -60, paddingTop: 60 }}>
          <Illustration name={event.illustration} width="100%" height={220} background={event.dark ? colors.navy : event.tint} />
        </View>
        <View style={styles.pad}>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: spacing.xl, marginBottom: spacing.sm }}>
            <Badge kind="neutral" label={event.category} />
            {event.free ? <Badge kind="free" label="Free entry" /> : <Badge kind="neutral" label={event.price ?? ''} />}
          </View>
          <Text style={[type.title, { marginBottom: 6 }]}>{event.title}</Text>
          {event.free && <Text style={[styles.freeNote]}>bring a dish to share</Text>}

          <Card style={{ padding: spacing.lg, marginTop: spacing.lg }}>
            <View style={styles.infoRow}>
              <Icon name="calendar" size={16} color={colors.blue} />
              <Text style={type.bodyMedium}>
                {event.weekday} {event.day} {event.month} · {event.time}
              </Text>
            </View>
            <View style={[styles.infoRow, { marginTop: 10 }]}>
              <Icon name="mapPin" size={16} color={colors.blue} />
              <Text style={type.bodyMedium}>
                {event.venue}, {event.city}
              </Text>
            </View>
            <View style={[styles.infoRow, { marginTop: 10 }]}>
              <Icon name="users" size={16} color={colors.blue} />
              <Text style={type.bodyMedium}>{event.going + (going ? 1 : 0)} going</Text>
            </View>
          </Card>

          <Card style={{ padding: spacing.lg, marginTop: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <Avatar initial={event.organizer.initial} color={event.organizer.color} size={44} verified={event.organizer.verified} />
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{event.organizer.name}</Text>
                <Text style={type.caption}>{event.organizerNote}</Text>
              </View>
              {event.organizer.verified && <Badge kind="verified" />}
            </View>
          </Card>

          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>About</Text>
          <Text style={type.body}>{event.about}</Text>
        </View>
      </Screen>

      <View style={styles.actionBar}>
        <CircleButton
          icon={saved ? 'bookmarkFilled' : 'bookmark'}
          color={saved ? colors.amber : colors.ink}
          bg={colors.sand}
          size={52}
          label={t.save}
          onPress={() => toggleSaved(event.id)}
        />
        <CircleButton icon="share" bg={colors.sand} size={52} label={t.share} />
        <Button
          label={going ? `✓ Participating — ${event.going + 1} going` : `Participate — ${event.going} going`}
          variant={going ? 'success' : 'dark'}
          onPress={() => toggleParticipating(event.id)}
          style={{ flex: 1 }}
        />
      </View>

      <View style={styles.floatingBack} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/events'))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  freeNote: {
    fontFamily: font.serifItalic,
    fontSize: 15,
    color: colors.green,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
