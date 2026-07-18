import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderBar, Avatar, Button, Field } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { useApp } from '../src/state/AppState';
import { colors, spacing, type } from '../src/theme/tokens';

export default function ProfileSetup() {
  const router = useRouter();
  const { t, completeProfile, signIn, user, language, setLanguage } = useApp();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [city, setCity] = useState(user.city);
  const [bio, setBio] = useState('');

  const finish = () => {
    completeProfile({ name: name || 'Amine Ben Salah', city: city || 'Paris', bio });
    signIn(user.phone);
    router.replace('/(tabs)/home');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar />
        <Text style={[type.display, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>{t.profileSetupTitle}</Text>
        <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xxl }]}>{t.profileSetupBody}</Text>

        <View style={styles.avatarRow}>
          <Avatar initial={(name.trim()[0] ?? 'T').toUpperCase()} color={colors.teal} size={72} />
          <Pressable accessibilityRole="button" style={styles.photoBtn}>
            <Icon name="camera" size={16} color={colors.blue} />
            <Text style={[type.smallMedium, { color: colors.blue }]}>Add a photo</Text>
          </Pressable>
        </View>

        <Field label="Full name" value={name} onChangeText={setName} placeholder="Amine Ben Salah" />
        <Field label="Current city & country" value={city} onChangeText={setCity} placeholder="Paris, France" />
        <Field
          label="Short bio"
          optional
          multiline
          value={bio}
          onChangeText={setBio}
          placeholder="What can you offer? What might you need?"
        />

        <Text style={[type.overline, { marginBottom: 7 }]}>Preferred language</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xxl }}>
          {(['en', 'fr'] as const).map((l) => (
            <Pressable
              key={l}
              onPress={() => setLanguage(l)}
              accessibilityRole="button"
              style={[styles.langOption, language === l && styles.langOptionActive]}
            >
              <Text style={[type.bodyMedium, language === l && { color: colors.white }]}>
                {l === 'en' ? 'English' : 'Français'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.matchingNote}>
          <Icon name="heart" size={16} color={colors.pink} />
          <Text style={[type.small, { flex: 1 }]}>
            Matching (Rencontre) stays <Text style={{ fontFamily: 'Inter_600SemiBold', color: colors.ink }}>off by default</Text>.
            You can enable it later from your profile.
          </Text>
        </View>

        <Button label={t.done} variant="dark" onPress={finish} style={{ marginTop: spacing.xl }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.xxl,
  },
  photoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.blueSoft,
  },
  langOption: {
    flex: 1,
    height: 48,
    borderRadius: 999,
    borderWidth: 1.3,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langOptionActive: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  matchingNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.pinkSoft,
    borderRadius: 16,
    padding: spacing.lg,
  },
});
