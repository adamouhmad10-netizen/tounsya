import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { fundraisers } from '../../src/data/mock';
import { colors, spacing, type } from '../../src/theme/tokens';
import { FundraiserCard } from '../../src/components/cards';
import { Chip, HeaderBar, Screen } from '../../src/components/ui';
import { useT } from '../../src/state/AppState';

export default function Fundraisers() {
  const t = useT();
  const [filter, setFilter] = useState<'all' | 'official' | 'community'>('all');
  const list = fundraisers.filter((f) =>
    filter === 'all' ? true : filter === 'official' ? f.official : !f.official,
  );

  return (
    <Screen>
      <HeaderBar />
      <Text style={[type.overline, { color: colors.coral }]}>SOLIDARITY</Text>
      <Text style={[type.display, { marginTop: 4, marginBottom: spacing.sm }]}>{t.fundraisers}</Text>
      <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xl }]}>
        Verified causes from the community and from Tounsya. Contributions happen on trusted external platforms.
      </Text>

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl }}>
        <Chip label={t.all} selected={filter === 'all'} onPress={() => setFilter('all')} />
        <Chip label="Official" selected={filter === 'official'} onPress={() => setFilter('official')} />
        <Chip label="Community" selected={filter === 'community'} onPress={() => setFilter('community')} />
      </View>

      {list.map((f) => (
        <FundraiserCard key={f.id} item={f} />
      ))}
    </Screen>
  );
}
