import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { Avatar, Badge, Button, Card, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useApp();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Product not found" actionLabel="Back to products" onAction={() => router.replace('/products')} />
      </Screen>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen padded={false} bottomSpace={110}>
        <View style={{ height: 250, backgroundColor: product.tint, marginTop: -60, paddingTop: 60 }}>
          <Illustration name={product.illustration} width="100%" height={250} background={product.tint} />
          {/* gallery dots */}
          <View style={styles.galleryDots}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
            ))}
          </View>
        </View>

        <View style={styles.pad}>
          <Text style={[type.title, { marginTop: spacing.xl, marginBottom: 4 }]}>{product.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={styles.price}>{product.price}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Icon name="star" size={14} color={colors.amber} />
              <Text style={type.smallMedium}>{product.rating} · {product.reviews} reviews</Text>
            </View>
          </View>

          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>Description</Text>
          <Text style={type.body}>{product.description}</Text>

          <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>Seller</Text>
          <Card
            style={{ padding: spacing.lg }}
            onPress={() => router.push(`/seller/${product.seller.id}`)}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <Avatar initial={product.seller.initial} color={product.seller.color} size={46} verified={product.seller.verified} />
              <View style={{ flex: 1 }}>
                <Text style={type.bodyMedium}>{product.seller.name}</Text>
                <Text style={type.caption}>{product.city}</Text>
              </View>
              {product.seller.verified && <Badge kind="verified" />}
              <Icon name="chevronRight" size={17} color={colors.faint} />
            </View>
          </Card>

          <View style={styles.note}>
            <Icon name="message" size={14} color={colors.muted} />
            <Text style={[type.caption, { flex: 1, lineHeight: 16 }]}>
              You arrange payment and delivery directly with the seller — no checkout in the app.
            </Text>
          </View>
        </View>
      </Screen>

      <View style={styles.actionBar}>
        <CircleButton icon="heart" bg={colors.sand} size={52} label={t.save} />
        <Button label="Message seller" icon="message" variant="dark" onPress={() => router.push('/chat/c1')} style={{ flex: 1 }} />
        <Button label={t.whatsapp} icon="whatsapp" variant="success" onPress={() => {}} style={{ flex: 1 }} />
      </View>

      <View style={styles.floatingBack} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/products'))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: spacing.xl },
  price: {
    fontFamily: font.serif,
    fontSize: 26,
    color: colors.green,
    marginRight: 6,
  },
  galleryDots: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.white,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.sand,
    borderRadius: 14,
    padding: spacing.md,
    marginTop: spacing.lg,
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
