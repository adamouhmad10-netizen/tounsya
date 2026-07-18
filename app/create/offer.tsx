import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { categoryMeta } from '../../src/data/mock';
import { people } from '../../src/data/mock';
import type { CategoryId, IllustrationName } from '../../src/data/types';
import { useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import { AnonymousBlock, ContactMethodRow, PhotoPicker } from '../../src/components/createShared';
import { Badge, Button, Chip, Field, HeaderBar, Toggle } from '../../src/components/ui';

const catArt: Record<string, { ill: IllustrationName; tint: string }> = {
  housing: { ill: 'archDoor', tint: colors.tealSoft },
  transport: { ill: 'sunSea', tint: colors.tealSoft },
  delivery: { ill: 'parcel', tint: colors.amberSoft },
  jobs: { ill: 'briefcase', tint: colors.greenSoft },
  advice: { ill: 'hands', tint: colors.blueSoft },
  health: { ill: 'stethoscope', tint: colors.pinkSoft },
  products: { ill: 'oliveBranch', tint: colors.greenSoft },
};

export default function CreateOffer() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, user, addPost, anonymousMode } = useApp();

  const [category, setCategory] = useState<CategoryId>('housing');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState(2);
  const [price, setPrice] = useState('');
  const [free, setFree] = useState(false);
  const [location, setLocation] = useState(`${user.city}`);
  const [anonymous, setAnonymous] = useState(anonymousMode);
  const [anonContact, setAnonContact] = useState<string | null>(null);
  const [contact, setContact] = useState('In-app chat');

  const canPublish = title.trim().length > 2 && (!anonymous || !!anonContact);

  const publish = () => {
    const art = catArt[category] ?? catArt.housing;
    addPost({
      id: `mine-${Date.now()}`,
      kind: 'offer',
      category,
      title: title.trim(),
      description: description.trim() || 'Posted from the Tounsya prototype.',
      price: free ? undefined : price ? `€${price.replace(/[^\d]/g, '')}` : undefined,
      free,
      location: location || user.city,
      city: user.city,
      timeAgo: 'now',
      user: anonymous ? people.anonymous : { ...people.amine, name: user.name, initial: user.initial, verified: user.verified },
      anonymous,
      anonymousContact: anonContact ?? undefined,
      illustration: art.ill,
      tint: art.tint,
    });
    router.replace({ pathname: '/create/success', params: { kind: 'offer' } });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar right={<Badge kind="offer" />} />
        <Text style={[type.overline, { color: colors.teal }]}>I PROPOSE A SERVICE</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.xxl }]}>New offer</Text>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>{t.category}</Text>
        <View style={styles.chipWrap}>
          {categoryMeta.map((c) => (
            <Chip key={c.id} label={c.label} small selected={category === c.id} onPress={() => setCategory(c.id as CategoryId)} />
          ))}
        </View>

        <Field label="Title" value={title} onChangeText={setTitle} placeholder="Bright room near Bastille — from March" />
        <Field
          label="Description"
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Sunny furnished room, friendly flatmate, fibre wifi. Looking for someone tidy and easy-going."
        />

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Photos · up to 5</Text>
        <PhotoPicker count={photos} onAdd={() => setPhotos((p) => Math.min(4, p + 1))} />

        <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-end' }}>
          <Field
            label="Price"
            value={free ? '' : price}
            onChangeText={setPrice}
            placeholder="€ 480 / month"
            keyboardType="numeric"
            editable={!free}
            style={{ flex: 1 }}
          />
          <View style={{ alignItems: 'center', marginBottom: spacing.lg }}>
            <Text style={[type.overline, { marginBottom: 8 }]}>{t.free}</Text>
            <Toggle value={free} onChange={setFree} />
          </View>
        </View>

        <Field label="Location" value={location} onChangeText={setLocation} placeholder="Paris 11e — Bastille" />

        <AnonymousBlock anonymous={anonymous} onToggle={setAnonymous} contact={anonContact} onContact={setAnonContact} />

        {!anonymous && (
          <>
            <Text style={[type.overline, { marginBottom: spacing.sm }]}>Contact via</Text>
            <ContactMethodRow value={contact} onChange={setContact} />
          </>
        )}

        <Button label={t.publishOffer} disabled={!canPublish} onPress={publish} style={{ marginTop: spacing.sm }} />
        <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.md, color: colors.faint }]}>
          Verified members’ posts get 3× more answers.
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
