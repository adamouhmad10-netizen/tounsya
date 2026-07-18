import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { categoryMeta, people } from '../../src/data/mock';
import type { CategoryId, IllustrationName } from '../../src/data/types';
import { useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import { AnonymousBlock, ContactMethodRow } from '../../src/components/createShared';
import { Badge, Button, Chip, Field, HeaderBar } from '../../src/components/ui';

const catArt: Record<string, { ill: IllustrationName; tint: string }> = {
  housing: { ill: 'archWindow', tint: colors.blueSoft },
  transport: { ill: 'route', tint: colors.tealSoft },
  delivery: { ill: 'parcel', tint: colors.amberSoft },
  jobs: { ill: 'briefcase', tint: colors.greenSoft },
  advice: { ill: 'hands', tint: colors.blueSoft },
  health: { ill: 'stethoscope', tint: colors.pinkSoft },
  products: { ill: 'oliveBranch', tint: colors.greenSoft },
};

const urgencies = ['Flexible', 'This week', 'Urgent'];

export default function CreateRequest() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, user, addPost, anonymousMode } = useApp();

  const [category, setCategory] = useState<CategoryId>('transport');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [from, setFrom] = useState('Paris');
  const [to, setTo] = useState('Tunis');
  const [urgency, setUrgency] = useState('This week');
  const [budget, setBudget] = useState('');
  const [anonymous, setAnonymous] = useState(anonymousMode);
  const [anonContact, setAnonContact] = useState<string | null>(null);
  const [contact, setContact] = useState('In-app chat');

  const isTransport = category === 'transport' || category === 'delivery';
  const canPost = title.trim().length > 2 && (!anonymous || !!anonContact);

  const publish = () => {
    const art = catArt[category] ?? catArt.housing;
    addPost({
      id: `mine-${Date.now()}`,
      kind: 'request',
      category,
      title: title.trim(),
      description: details.trim() || 'Posted from the Tounsya prototype.',
      price: budget ? `€${budget.replace(/[^\d]/g, '')}` : undefined,
      priceNote: budget ? 'budget' : undefined,
      location: isTransport ? `${from} → ${to}` : user.city,
      city: user.city,
      timeAgo: 'now',
      urgency,
      user: anonymous ? people.anonymous : { ...people.amine, name: user.name, initial: user.initial, verified: user.verified },
      anonymous,
      anonymousContact: anonContact ?? undefined,
      route: isTransport ? { from, to, date: urgency } : undefined,
      illustration: art.ill,
      tint: art.tint,
    });
    router.replace({ pathname: '/create/success', params: { kind: 'request' } });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar right={<Badge kind="request" />} />
        <Text style={[type.overline, { color: colors.blue }]}>I’M LOOKING FOR</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.xxl }]}>New request</Text>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>{t.category}</Text>
        <View style={styles.chipWrap}>
          {categoryMeta.map((c) => (
            <Chip key={c.id} label={c.label} small selected={category === c.id} onPress={() => setCategory(c.id as CategoryId)} />
          ))}
        </View>

        <Field label="Title" value={title} onChangeText={setTitle} placeholder="Package to Tunis before Eid — under 3 kg" />
        <Field
          label="Details"
          multiline
          value={details}
          onChangeText={setDetails}
          placeholder="A small box of gifts for my parents in La Marsa. Flexible on dates — any traveler mid-March works."
        />

        {isTransport && (
          <>
            <Text style={[type.overline, { marginBottom: spacing.sm }]}>Route</Text>
            <View style={{ flexDirection: 'row', gap: spacing.md }}>
              <Field value={from} onChangeText={setFrom} placeholder="From" style={{ flex: 1 }} />
              <Field value={to} onChangeText={setTo} placeholder="To" style={{ flex: 1 }} />
            </View>
          </>
        )}

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Urgency</Text>
        <View style={[styles.chipWrap, { marginBottom: spacing.xl }]}>
          {urgencies.map((u) => (
            <Chip key={u} label={u} small selected={urgency === u} onPress={() => setUrgency(u)} />
          ))}
        </View>

        <Field label="Budget" optional value={budget} onChangeText={setBudget} placeholder="€ 20 · negotiable" keyboardType="numeric" />

        <AnonymousBlock anonymous={anonymous} onToggle={setAnonymous} contact={anonContact} onContact={setAnonContact} />

        {!anonymous && (
          <>
            <Text style={[type.overline, { marginBottom: spacing.sm }]}>Contact via</Text>
            <ContactMethodRow value={contact} onChange={setContact} />
          </>
        )}

        <Button label={t.postRequest} variant="dark" disabled={!canPost} onPress={publish} style={{ marginTop: spacing.sm }} />
        <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.md, color: colors.faint }]}>
          We’ll notify travelers and members who can help.
        </Text>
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
