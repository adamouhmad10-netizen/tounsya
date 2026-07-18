import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Button, Chip, Field, HeaderBar, Toggle } from '../../src/components/ui';

const itemTypes = ['Documents', 'Medicine', 'Small gifts', 'Clothes', 'Food (sealed)', 'Electronics'];

export default function CreateTransport() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useApp();
  const [mode, setMode] = useState<'offer' | 'request'>('offer');
  const [from, setFrom] = useState('Paris');
  const [to, setTo] = useState('Tunis');
  const [date, setDate] = useState('');
  const [items, setItems] = useState<string[]>(['Documents', 'Small gifts']);
  const [weight, setWeight] = useState('5');
  const [free, setFree] = useState(true);
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');

  const toggleItem = (i: string) =>
    setItems((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar />
        <Text style={[type.overline, { color: colors.teal }]}>TRAVELERS & TRANSPORT</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.xl }]}>New trip</Text>

        <View style={styles.modeRow}>
          {(['offer', 'request'] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              accessibilityRole="button"
              accessibilityState={{ selected: mode === m }}
              style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
            >
              <Text style={[styles.modeLabel, mode === m && { color: colors.white }]}>
                {m === 'offer' ? 'I offer transport' : 'I need transport'}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Route</Text>
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Field value={from} onChangeText={setFrom} placeholder="From" style={{ flex: 1 }} />
          <Field value={to} onChangeText={setTo} placeholder="To" style={{ flex: 1 }} />
        </View>
        <Field label="Travel date" value={date} onChangeText={setDate} placeholder="Tue 18 March" />

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>
          {mode === 'offer' ? 'I can carry' : 'What I need carried'}
        </Text>
        <View style={styles.chipWrap}>
          {itemTypes.map((i) => (
            <Chip key={i} label={i} small selected={items.includes(i)} onPress={() => toggleItem(i)} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-end' }}>
          <Field label="Max weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={{ flex: 1 }} />
          <View style={{ alignItems: 'center', marginBottom: spacing.lg }}>
            <Text style={[type.overline, { marginBottom: 8 }]}>{t.free}</Text>
            <Toggle value={free} onChange={setFree} />
          </View>
        </View>
        {!free && <Field label="Price" value={price} onChangeText={setPrice} placeholder="€5 / kg" />}

        <Field
          label="Notes"
          optional
          multiline
          value={notes}
          onChangeText={setNotes}
          placeholder="Hand-over at CDG or a metro station. Photo confirmation on delivery."
        />

        <Button
          label={mode === 'offer' ? 'Publish trip' : 'Post transport request'}
          disabled={from.trim().length < 2 || to.trim().length < 2}
          onPress={() => router.replace({ pathname: '/create/success', params: { kind: mode } })}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  modeRow: {
    flexDirection: 'row',
    backgroundColor: colors.sand,
    borderRadius: radius.pill,
    padding: 4,
    marginBottom: spacing.xl,
  },
  modeBtn: {
    flex: 1,
    height: 42,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBtnActive: {
    backgroundColor: colors.teal,
  },
  modeLabel: {
    fontFamily: font.medium,
    fontSize: 13,
    color: colors.muted,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.xl,
  },
});
