import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { events } from '../../src/data/mock';

const MONTHS: Record<string, string> = {
  JAN: 'January', FEB: 'February', MAR: 'March', APR: 'April', MAY: 'May', JUN: 'June',
  JUL: 'July', AUG: 'August', SEP: 'September', OCT: 'October', NOV: 'November', DEC: 'December',
};
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon } from '../../src/components/Icon';
import Svg, { Path, Polygon } from 'react-native-svg';
import { Avatar, Button, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

/**
 * Event detail — built to the approved frame `02-event-detail 1.png` (390x844):
 *
 *   hero        pink bunting banner y0..226, back circle + share circle
 *   chip        "Community event" coral pill at y252
 *   title       serif, 2 lines
 *   info card   white 350x98 at y377 — calendar row + divider + location row
 *   organizer   avatar + name/"Organizer · verified" and "N going" on the right
 *   about       two lines of copy
 *   participate coral button at y645; "Save event · Add to calendar" link
 */
const REF = { frame: 390, gutter: 20, heroHeight: 226 };

const BUNTING_COLORS = [colors.coral, colors.teal, colors.amber, colors.coral, colors.teal, colors.amber];

/** A single bunting garland — the string dips in a shallow arc; flags hang below. */
function Bunting({ width, top }: { width: number; top: number }) {
  const n = 7;
  const pad = 30;
  const span = width - pad * 2;
  const y = (i: number) => 8 + Math.sin((i / (n - 1)) * Math.PI) * -6 + Math.abs(i - (n - 1) / 2) * 3;
  const pts = Array.from({ length: n }, (_, i) => ({ x: pad + (span * i) / (n - 1), y: y(i) }));
  return (
    <View style={{ position: 'absolute', top, left: 0, width }}>
      <Svg width={width} height={40}>
        <Path
          d={`M0 6 ${pts.map((p) => `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')} L${width} 6`}
          stroke={colors.navy}
          strokeWidth={2}
          fill="none"
        />
        {pts.slice(0, n).map((p, i) => (
          <Polygon
            key={i}
            points={`${p.x - 9},${p.y} ${p.x + 9},${p.y} ${p.x},${p.y + 22}`}
            fill={BUNTING_COLORS[i % BUNTING_COLORS.length]}
          />
        ))}
      </Svg>
    </View>
  );
}

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, participating, toggleParticipating, isSaved, toggleSaved } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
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
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + v(24) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero: plain pink banner with a single bunting garland, as the frame. */}
        <View style={{ height: v(REF.heroHeight), backgroundColor: colors.coralSoft, justifyContent: 'flex-start' }}>
          <Bunting width={frameW} top={Math.max(insets.top, 20) + 34} />
        </View>

        <View style={{ paddingHorizontal: gutter, marginTop: 14 }}>
          <View style={styles.chip}>
            <Text style={styles.chipLabel}>{event.category} event</Text>
          </View>

          <Text style={styles.title}>{event.title}</Text>

          {/* Info card */}
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Icon name="calendar" size={16} color={colors.coral} />
              <Text style={styles.infoText} numberOfLines={1}>{event.weekday} {event.day} {MONTHS[event.month] ?? event.month} · {event.time}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoRow}>
              <Icon name="mapPin" size={16} color={colors.coral} />
              <Text style={styles.infoText} numberOfLines={1}>{event.venue}, {event.city}</Text>
            </View>
          </View>

          {/* Organizer */}
          <View style={styles.organizerRow}>
            <Avatar initial={event.organizer.initial} color={event.organizer.color} size={44} verified={event.organizer.verified} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.organizerName} numberOfLines={1}>{event.organizer.name}</Text>
              <Text style={styles.organizerSub} numberOfLines={1}>Organizer{event.organizer.verified ? ' · verified' : ''}</Text>
            </View>
            <View style={styles.goingRow}>
              <Icon name="users" size={15} color={colors.muted} />
              <Text style={styles.goingText}>{event.going + (going ? 1 : 0)} going</Text>
            </View>
          </View>

          <Text style={styles.about}>{event.about}</Text>

          <Button
            label={going ? 'Going — tap to cancel' : 'Participate'}
            variant={going ? 'success' : 'coral'}
            onPress={() => toggleParticipating(event.id)}
            style={{ marginTop: v(40) }}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => toggleSaved(event.id)}
            hitSlop={8}
            style={{ marginTop: v(16), alignSelf: 'center' }}
          >
            <Text style={styles.link}>{saved ? 'Saved' : 'Save event'} · Add to calendar</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Floating hero controls */}
      <View style={[styles.heroControls, { top: insets.top + 12, left: gutter, right: gutter }]} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/events'))} />
        <CircleButton icon="share" label={t.share} onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: radius.chip,
    backgroundColor: colors.coralSoft,
  },
  chipLabel: { fontFamily: font.semibold, fontSize: 11.5, color: colors.coralDeep },
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 33,
    color: colors.ink,
    marginTop: 12,
  },
  infoCard: {
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 22,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 26 },
  infoDivider: { height: 1, backgroundColor: colors.borderSoft, marginVertical: 8 },
  infoText: { flex: 1, minWidth: 0, fontFamily: font.regular, fontSize: 14.5, lineHeight: 20, color: colors.ink },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  organizerName: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  organizerSub: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted, marginTop: 1 },
  goingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 0 },
  goingText: { fontFamily: font.regular, fontSize: 13, color: colors.muted },
  about: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.ink,
    marginTop: 20,
  },
  link: { fontFamily: font.semibold, fontSize: 14, color: colors.blue },
  heroControls: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
