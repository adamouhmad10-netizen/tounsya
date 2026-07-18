import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { fundraisers } from '../../src/data/mock';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Avatar, Badge, Button, Card, EmptyState, HeaderBar, ProgressBar, Screen } from '../../src/components/ui';

export default function FundraiserDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const item = fundraisers.find((f) => f.id === id);

  if (!item) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Fundraiser not found" actionLabel="Back" onAction={() => router.back()} />
      </Screen>
    );
  }

  const pct = Math.min(1, item.collected / item.target);

  return (
    <Screen bottomSpace={44}>
      <HeaderBar />
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.md }}>
        {item.official ? <Badge kind="official" label="Official fundraiser" /> : <Badge kind="neutral" label="Community fundraiser" />}
        {item.organizerVerified && <Badge kind="verified" />}
      </View>
      <Text style={[type.title, { marginBottom: 6 }]}>{item.title}</Text>
      <Text style={[type.small, { marginBottom: spacing.xl }]}>
        {item.organizer} · {item.city}
      </Text>

      <Card style={{ padding: spacing.xl, marginBottom: spacing.xl }}>
        <ProgressBar value={pct} height={10} />
        <View style={styles.amountRow}>
          <View>
            <Text style={styles.amount}>{item.currency}{item.collected.toLocaleString()}</Text>
            <Text style={type.small}>collected of {item.currency}{item.target.toLocaleString()}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[type.subheading]}>{item.contributors}</Text>
            <Text style={type.small}>contributors</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[type.subheading]}>{item.daysLeft}</Text>
            <Text style={type.small}>days left</Text>
          </View>
        </View>
      </Card>

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>The story</Text>
      <Text style={[type.body, { marginBottom: spacing.xl }]}>{item.story}</Text>

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Recent supporters</Text>
      <Card padded={false} style={{ marginBottom: spacing.xl }}>
        {item.supporters.map((s, i) => (
          <View key={i} style={[styles.supporterRow, i > 0 && { borderTopWidth: 1, borderColor: colors.line }]}>
            <Avatar initial={s.name[0]} color={[colors.teal, colors.coral, colors.blue, colors.amber][i % 4]} size={34} />
            <Text style={[type.bodyMedium, { flex: 1 }]}>{s.name}</Text>
            <Text style={type.smallMedium}>{item.currency}{s.amount}</Text>
            <Text style={[type.caption, { width: 34, textAlign: 'right' }]}>{s.timeAgo}</Text>
          </View>
        ))}
      </Card>

      <Button
        label="Contribute on the fundraiser page"
        variant="coral"
        icon="externalLink"
        onPress={() => Linking.openURL(item.externalUrl).catch(() => {})}
      />
      <View style={styles.externalNote}>
        <Icon name="lock" size={14} color={colors.muted} />
        <Text style={[type.caption, { flex: 1, lineHeight: 16 }]}>
          Payments happen on a secure external platform — Tounsya never collects money in the app.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: spacing.lg,
    gap: spacing.lg,
  },
  amount: {
    fontFamily: font.serif,
    fontSize: 28,
    color: colors.coralDeep,
  },
  supporterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  externalNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: spacing.md,
    backgroundColor: colors.sand,
    borderRadius: radius.md,
    padding: spacing.md,
  },
});
