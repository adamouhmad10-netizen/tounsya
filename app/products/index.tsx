import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { products } from '../../src/data/mock';
import { colors, spacing, type } from '../../src/theme/tokens';
import { ProductCard } from '../../src/components/cards';
import { Chip, ChipRow, HeaderBar, Screen } from '../../src/components/ui';

const filters = ['All', 'Food', 'Olive oil', 'Crafts', 'Home', 'Beauty'];

const filterMap: Record<string, string[]> = {
  Food: ['p3'],
  'Olive oil': ['p1'],
  Crafts: ['p2', 'p4', 'p6'],
  Home: ['p2', 'p4', 'p6'],
  Beauty: ['p5'],
};

export default function Products() {
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? products : products.filter((p) => filterMap[filter]?.includes(p.id));

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <HeaderBar />
        <Text style={[type.overline, { color: colors.green }]}>A TASTE OF HOME</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.lg }]}>Tunisian products</Text>
      </View>

      <ChipRow style={{ paddingLeft: spacing.xl, marginBottom: spacing.xl, flexGrow: 0 }}>
        {filters.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </ChipRow>

      <View style={{ paddingHorizontal: spacing.xl, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
        {list.map((p) => (
          <View key={p.id} style={{ width: '47.5%', flexGrow: 1, maxWidth: '48.5%' }}>
            <ProductCard product={p} />
          </View>
        ))}
      </View>
    </Screen>
  );
}
