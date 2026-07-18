import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import { PhotoPicker } from '../../src/components/createShared';
import { Button, Chip, Field, HeaderBar } from '../../src/components/ui';

const categories = ['Community', 'Culture', 'Food', 'Music', 'Sport'];

export default function CreateEvent() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Community');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const [cover, setCover] = useState(1);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar />
        <Text style={[type.overline, { color: colors.amber }]}>BRING PEOPLE TOGETHER</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.xxl }]}>{t.createEvent}</Text>

        <Field label="Event title" value={title} onChangeText={setTitle} placeholder="Tunisian community picnic — Tempelhof" />

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>{t.category}</Text>
        <View style={styles.chipWrap}>
          {categories.map((c) => (
            <Chip key={c} label={c} small selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </View>

        <Field
          label="Description"
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Couscous, mint tea, music and football on the field. Newcomers especially welcome!"
        />

        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Field label="Date" value={date} onChangeText={setDate} placeholder="Sun 16 March" style={{ flex: 1 }} />
          <Field label="Time" value={time} onChangeText={setTime} placeholder="12:00 – 18:00" style={{ flex: 1 }} />
        </View>
        <Field label="Location" value={location} onChangeText={setLocation} placeholder="Tempelhofer Feld, Berlin" />
        <Field label="Capacity" optional value={capacity} onChangeText={setCapacity} placeholder="No limit" keyboardType="numeric" />

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Cover</Text>
        <PhotoPicker count={cover} onAdd={() => setCover((c) => Math.min(4, c + 1))} />

        <Button
          label="Publish event"
          disabled={title.trim().length < 3}
          onPress={() => router.replace('/events')}
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.xl,
  },
});
