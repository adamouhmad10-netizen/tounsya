import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Button, Chip, Field, HeaderBar, Toggle } from '../../src/components/ui';

const interestOptions = ['Design', 'Coffee', 'Mezoued', 'Running', 'Cinema', 'Cooking', 'Sea', 'Books', 'Football', 'Travel', 'Photography', 'Music'];

export default function MatchingSetup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, setMatchingEnabled } = useApp();
  const [photos, setPhotos] = useState(1);
  const [bio, setBio] = useState('');
  const [age, setAge] = useState('27');
  const [city, setCity] = useState(user.city);
  const [height, setHeight] = useState('');
  const [interests, setInterests] = useState<string[]>(['Coffee']);
  const [visibleToVerified, setVisibleToVerified] = useState(true);
  const [hideFromContacts, setHideFromContacts] = useState(true);

  const toggleInterest = (i: string) =>
    setInterests((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : cur.length < 6 ? [...cur, i] : cur));

  const start = () => {
    setMatchingEnabled(true);
    router.replace('/matching/deck');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar />
        <Text style={[type.overline, { color: colors.pink }]}>RENCONTRE · YOUR DATING PROFILE</Text>
        <Text style={[type.display, { marginTop: 4, marginBottom: spacing.sm }]}>Show your best self</Text>
        <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xxl }]}>
          This profile is only visible inside Rencontre — never on your offers, requests or chats.
        </Text>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Photos · at least 1, we recommend 3–5</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={i < photos ? 'Photo added' : 'Add photo'}
              onPress={() => setPhotos((p) => (i < p ? p : Math.min(5, p + 1)))}
              style={[styles.photoSlot, i < photos && styles.photoFilled]}
            >
              {i < photos ? <Icon name="image" size={18} color={colors.pink} /> : <Icon name="plus" size={16} color={colors.faint} />}
            </Pressable>
          ))}
        </View>

        <Field label="Bio" multiline value={bio} onChangeText={setBio} placeholder="Graphic designer by day, couscous critic by night." />
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Field label="Age" value={age} onChangeText={setAge} keyboardType="numeric" style={{ flex: 1 }} />
          <Field label="Height (cm)" optional value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="170" style={{ flex: 2 }} />
        </View>
        <Field label="City" value={city} onChangeText={setCity} />

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Interests · up to 6</Text>
        <View style={styles.chipWrap}>
          {interestOptions.map((i) => (
            <Chip key={i} label={i} small selected={interests.includes(i)} onPress={() => toggleInterest(i)} />
          ))}
        </View>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Privacy</Text>
        <View style={styles.privacyBox}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={type.bodyMedium}>Only show me to verified members</Text>
            </View>
            <Toggle value={visibleToVerified} onChange={setVisibleToVerified} />
          </View>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={type.bodyMedium}>Hide me from people I’ve chatted with</Text>
            </View>
            <Toggle value={hideFromContacts} onChange={setHideFromContacts} />
          </View>
        </View>

        <Button label="Start discovering" variant="gradient" disabled={photos < 1} onPress={start} style={{ marginTop: spacing.xl }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  photoSlot: {
    flex: 1,
    aspectRatio: 0.8,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoFilled: {
    backgroundColor: colors.pinkSoft,
    borderColor: colors.pink,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.xl,
  },
  privacyBox: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    paddingVertical: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
  },
});
