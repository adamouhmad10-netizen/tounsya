import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import { PhotoPicker } from '../../src/components/createShared';
import { Avatar, Button, Field, HeaderBar } from '../../src/components/ui';

export default function CreateMoment() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useApp();
  const [text, setText] = useState('');
  const [photos, setPhotos] = useState(1);

  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const tooLong = sentences > 3;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar title="Share a moment" />
        <View style={styles.userRow}>
          <Avatar initial={user.initial} color={colors.navy} size={42} verified={user.verified} />
          <View>
            <Text style={type.bodyMedium}>{user.name}</Text>
            <Text style={type.caption}>{user.city} · visible to the community</Text>
          </View>
        </View>

        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Photo or GIF</Text>
        <PhotoPicker count={photos} onAdd={() => setPhotos((p) => Math.min(4, p + 1))} />

        <Field
          label="Caption · max 3 short sentences"
          multiline
          value={text}
          onChangeText={setText}
          placeholder="Sunset football at Tempelhof after the picnic. Berlin, you’re alright."
        />
        {tooLong && (
          <Text style={[type.caption, { color: colors.coralDeep, marginTop: -8, marginBottom: spacing.md }]}>
            Moments stay light — keep it to 3 sentences.
          </Text>
        )}

        <Button
          label="Share moment"
          disabled={text.trim().length < 3 || tooLong}
          onPress={() => router.replace('/moments')}
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
});
