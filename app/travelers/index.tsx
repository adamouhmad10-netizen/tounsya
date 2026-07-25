import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { trips } from '../../src/data/mock';
import { colors } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { TripCard } from '../../src/components/cards';
import { Chip, ChipRow } from '../../src/components/ui';
import { PageHeader, PAGE_HEADER_REF } from '../../src/components/PageHeader';

const routeFilters = ['All routes', 'To Tunis', 'From Tunis', 'This month'];

/**
 * Travelers — built to the approved frame `01-travelers 1.svg` (390x844):
 * shared page header, a filter chip row at y189, then trip cards at y245 on a
 * 132 px pitch. The frame carries no "I need / I offer" action buttons and no
 * mode tabs — the "+" affordance is the header's action circle.
 */
const REF = {
  frame: 390,
  gutter: 20,
  headerToChips: 21,
  chipsToList: 16,
};

export default function Travelers() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [route, setRoute] = useState('All routes');

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const list = trips.filter((tr) => {
    if (route === 'To Tunis' && !['Tunis', 'Sousse'].includes(tr.to)) return false;
    if (route === 'From Tunis' && tr.from !== 'Tunis') return false;
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: Math.max(insets.top, v(PAGE_HEADER_REF.top)), paddingBottom: insets.bottom + v(28) }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: gutter }}>
          <PageHeader
            eyebrow="BRIDGES HOME"
            title="Travelers"
            action={{ icon: 'plus', label: 'Offer a trip', onPress: () => router.push('/create/transport') }}
          />
        </View>

        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToChips), flexGrow: 0 }}>
          {routeFilters.map((r) => (
            <Chip key={r} label={r} selected={route === r} onPress={() => setRoute(r)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.chipsToList) }}>
          {list.map((tr) => (
            <TripCard key={tr.id} trip={tr} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
