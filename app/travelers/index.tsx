import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { trips } from '../../src/data/mock';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { TripCard } from '../../src/components/cards';
import { Chip, ChipRow, HeaderBar, Screen } from '../../src/components/ui';
import { useT } from '../../src/state/AppState';

const routeFilters = ['All routes', 'To Tunis', 'From Tunis', 'This month'];

export default function Travelers() {
  const router = useRouter();
  const t = useT();
  const [mode, setMode] = useState<'all' | 'offer' | 'request'>('all');
  const [route, setRoute] = useState('All routes');

  const list = trips.filter((tr) => {
    if (mode !== 'all' && tr.kind !== mode) return false;
    if (route === 'To Tunis' && !['Tunis', 'Sousse'].includes(tr.to)) return false;
    if (route === 'From Tunis' && tr.from !== 'Tunis') return false;
    return true;
  });

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <HeaderBar />
        <Text style={[type.overline, { color: colors.teal }]}>PARCELS & RIDES, COMMUNITY-POWERED</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.lg }]}>{t.travelers}</Text>

        {/* Two primary actions */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl }}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/create/transport')}
            style={({ pressed }) => [styles.action, { backgroundColor: colors.navy }, pressed && { opacity: 0.9 }]}
          >
            <Icon name="search" size={18} color={colors.onDark} />
            <Text style={styles.actionLabel}>I need transport</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/create/transport')}
            style={({ pressed }) => [styles.action, { backgroundColor: colors.teal }, pressed && { opacity: 0.9 }]}
          >
            <Icon name="plane" size={18} color={colors.white} />
            <Text style={styles.actionLabel}>I offer transport</Text>
          </Pressable>
        </View>

        {/* Mode tabs */}
        <View style={styles.tabsRow}>
          {(['all', 'offer', 'request'] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              accessibilityRole="button"
              accessibilityState={{ selected: mode === m }}
              style={[styles.tabBtn, mode === m && styles.tabBtnActive]}
            >
              <Text style={[styles.tabLabel, mode === m && styles.tabLabelActive]}>
                {m === 'all' ? t.all : m === 'offer' ? 'Travelers' : 'Requests'}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ChipRow style={{ paddingLeft: spacing.xl, marginVertical: spacing.lg, flexGrow: 0 }}>
        {routeFilters.map((r) => (
          <Chip key={r} label={r} selected={route === r} onPress={() => setRoute(r)} />
        ))}
      </ChipRow>

      <View style={{ paddingHorizontal: spacing.xl }}>
        {list.map((tr) => (
          <TripCard key={tr.id} trip={tr} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  action: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 54,
    borderRadius: radius.lg,
  },
  actionLabel: {
    fontFamily: font.semibold,
    fontSize: 13.5,
    color: colors.white,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.sand,
    borderRadius: radius.pill,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    height: 38,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: colors.navy,
  },
  tabLabel: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: colors.muted,
  },
  tabLabelActive: {
    color: colors.onDark,
    fontFamily: font.semibold,
  },
});
