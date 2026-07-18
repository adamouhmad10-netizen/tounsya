import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { events } from '../../src/data/mock';
import { colors, spacing, type } from '../../src/theme/tokens';
import { EventCard } from '../../src/components/cards';
import { Chip, ChipRow, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';
import { useT } from '../../src/state/AppState';

const filters = ['Near me', 'Culture', 'Food', 'Music', 'Sport', 'Community'];

export default function Events() {
  const router = useRouter();
  const t = useT();
  const [filter, setFilter] = useState('Near me');
  const list = events.filter((e) => (filter === 'Near me' ? true : e.category === filter));

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <HeaderBar right={<CircleButton icon="calendar" label="Calendar view" />} />
        <Text style={[type.overline, { color: colors.coral }]}>WHAT’S ON</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.lg }]}>Événements</Text>
      </View>

      <ChipRow style={{ paddingLeft: spacing.xl, marginBottom: spacing.xl, flexGrow: 0 }}>
        {filters.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </ChipRow>

      <View style={{ paddingHorizontal: spacing.xl }}>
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
    </Screen>
  );
}
