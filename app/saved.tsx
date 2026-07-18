import React, { useState } from 'react';
import { View } from 'react-native';
import { events, listings, moments, products } from '../src/data/mock';
import { useApp } from '../src/state/AppState';
import { spacing } from '../src/theme/tokens';
import { EventCard, ListingCard, MomentCard, ProductCard } from '../src/components/cards';
import { Chip, EmptyState, HeaderBar, Screen } from '../src/components/ui';

type Filter = 'All' | 'Listings' | 'Events' | 'Products' | 'Moments';

export default function Saved() {
  const { t, savedIds } = useApp();
  const [filter, setFilter] = useState<Filter>('All');

  const savedListings = listings.filter((l) => savedIds.includes(l.id));
  const savedEvents = events.filter((e) => savedIds.includes(e.id));
  const savedProducts = products.filter((p) => savedIds.includes(p.id));
  const savedMoments = moments.filter((m) => savedIds.includes(m.id));
  const total = savedListings.length + savedEvents.length + savedProducts.length + savedMoments.length;

  const show = (f: Filter) => filter === 'All' || filter === f;

  return (
    <Screen>
      <HeaderBar title={t.saved} />
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl, flexWrap: 'wrap' }}>
        {(['All', 'Listings', 'Events', 'Products', 'Moments'] as Filter[]).map((f) => (
          <Chip key={f} label={f} small selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      {total === 0 ? (
        <EmptyState
          icon="heart"
          title="Nothing saved yet"
          body="Tap the heart on any offer, event or product to keep it here."
        />
      ) : (
        <>
          {show('Listings') && savedListings.map((l) => <ListingCard key={l.id} listing={l} />)}
          {show('Events') && savedEvents.map((e) => <EventCard key={e.id} event={e} />)}
          {show('Products') && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
              {savedProducts.map((p) => (
                <View key={p.id} style={{ width: '47%' }}>
                  <ProductCard product={p} />
                </View>
              ))}
            </View>
          )}
          {show('Moments') && savedMoments.map((m) => <MomentCard key={m.id} moment={m} />)}
        </>
      )}
    </Screen>
  );
}
