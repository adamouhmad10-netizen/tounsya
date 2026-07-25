import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { events } from '../../src/data/mock';
import { colors } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { EventCard } from '../../src/components/cards';
import { Chip, ChipRow, EmptyState } from '../../src/components/ui';
import { PageHeader, PAGE_HEADER_REF } from '../../src/components/PageHeader';
import { useT } from '../../src/state/AppState';

const filters = ['Near me', 'Culture', 'Food', 'Music', 'Sport', 'Community'];

/**
 * Events — built to the approved frame `01-events-list 1.svg` (390x844):
 * shared page header ("WHAT'S ON" / "Événements"), filter chips at y195, then
 * the event timeline — a date bubble in the left rail with each event card at
 * y251 on the right.
 */
const REF = { frame: 390, gutter: 20, headerToChips: 24, chipsToList: 17 };

export default function Events() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [filter, setFilter] = useState('Near me');

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const list = events.filter((e) => (filter === 'Near me' ? true : e.category === filter));

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: Math.max(insets.top, v(PAGE_HEADER_REF.top)), paddingBottom: 88 + insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: gutter }}>
          <PageHeader
            eyebrow="WHAT’S ON"
            title="Événements"
            action={{ icon: 'plus', label: t.createEvent, onPress: () => router.push('/create/event') }}
          />
        </View>

        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToChips), flexGrow: 0 }}>
          {filters.map((f) => (
            <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.chipsToList) }}>
          {list.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="No events in this category"
              body="Be the one who brings everyone together — create the first event."
              actionLabel={t.createEvent}
              onAction={() => router.push('/create/event')}
            />
          ) : (
            list.map((e) => <EventCard key={e.id} event={e} />)
          )}
        </View>
      </ScrollView>
    </View>
  );
}
