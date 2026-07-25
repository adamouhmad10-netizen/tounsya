import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fundraisers } from '../../src/data/mock';
import { colors } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { FundraiserCard } from '../../src/components/cards';
import { Chip, ChipRow } from '../../src/components/ui';
import { PageHeader, PAGE_HEADER_REF } from '../../src/components/PageHeader';

const filters: { id: 'all' | 'official' | 'community' | 'ending'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'official', label: 'Official' },
  { id: 'community', label: 'Community' },
  { id: 'ending', label: 'Ending soon' },
];

/**
 * Fundraisers — built to the approved frame `01-fundraisers 1.svg` (390x844):
 * shared page header ("SOLIDARITY" / "Fundraisers"), a filter chip row at y189,
 * then fundraiser cards at y245 on a 166 px pitch.
 */
const REF = { frame: 390, gutter: 20, headerToChips: 21, chipsToList: 16 };

export default function Fundraisers() {
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [filter, setFilter] = useState<'all' | 'official' | 'community' | 'ending'>('all');

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);
  const list = fundraisers
    .filter((f) =>
      filter === 'all' || filter === 'ending' ? true : filter === 'official' ? f.official : !f.official,
    )
    .sort((a, b) => (filter === 'ending' ? a.daysLeft - b.daysLeft : 0));

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: Math.max(insets.top, v(PAGE_HEADER_REF.top)), paddingBottom: insets.bottom + v(28) }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: gutter }}>
          <PageHeader eyebrow="SOLIDARITY" title="Fundraisers" />
        </View>

        <ChipRow style={{ paddingLeft: gutter, marginTop: v(REF.headerToChips), flexGrow: 0 }}>
          {filters.map((f) => (
            <Chip key={f.id} label={f.label} selected={filter === f.id} onPress={() => setFilter(f.id)} />
          ))}
        </ChipRow>

        <View style={{ paddingHorizontal: gutter, marginTop: v(REF.chipsToList) }}>
          {list.map((f) => (
            <FundraiserCard key={f.id} item={f} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
