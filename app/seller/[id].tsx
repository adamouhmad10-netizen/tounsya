import React from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { people, products } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { ProductCard } from '../../src/components/cards';
import { Avatar, Badge, Button, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

export default function SellerProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useApp();
  const seller = Object.values(people).find((p) => p.id === id);
  const sellerProducts = products.filter((p) => p.seller.id === id);

  if (!seller) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Seller not found" actionLabel="Back" onAction={() => router.back()} />
      </Screen>
    );
  }

  const avgRating =
    sellerProducts.length > 0
      ? (sellerProducts.reduce((a, p) => a + p.rating, 0) / sellerProducts.length).toFixed(1)
      : seller.rating?.toFixed(1) ?? '—';

  return (
    <Screen>
      <HeaderBar />
      <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
        <Avatar initial={seller.initial} color={seller.color} size={84} verified={seller.verified} />
        <Text style={[type.title, { marginTop: spacing.md }]}>{seller.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 }}>
          <Icon name="mapPin" size={13} color={colors.muted} />
          <Text style={type.small}>{seller.city} · member since {seller.memberSince}</Text>
        </View>
        {seller.tagline && (
          <Text style={[type.small, { marginTop: 6, textAlign: 'center', maxWidth: 280 }]}>{seller.tagline}</Text>
        )}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.md, alignItems: 'center' }}>
          {seller.verified && <Badge kind="verified" label="Identity verified" />}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="star" size={14} color={colors.amber} />
            <Text style={type.smallMedium}>{avgRating} seller rating</Text>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xxl }}>
        <Button label="Message" icon="message" variant="dark" small onPress={() => router.push('/chat/c1')} style={{ flex: 1 }} />
        <Button label={t.whatsapp} icon="whatsapp" variant="success" small onPress={() => {}} style={{ flex: 1 }} />
      </View>

      <Text style={[type.overline, { marginBottom: spacing.md }]}>
        Products · {sellerProducts.length}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
        {sellerProducts.map((p) => (
          <View key={p.id} style={{ width: '47.5%', flexGrow: 1, maxWidth: '48.5%' }}>
            <ProductCard product={p} />
          </View>
        ))}
      </View>
    </Screen>
  );
}
