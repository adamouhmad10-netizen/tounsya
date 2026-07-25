import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, CircleButton } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { useApp } from '../src/state/AppState';
import { colors, font, radius, spacing } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

/**
 * Profile setup — built to the approved Figma frame `09-profile-setup`
 * (390x844): back button, serif headline, one line of body copy, a navy
 * avatar with a coral camera badge, two labelled fields, a coral CTA and a
 * caption pointing at verification.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToTitle: 40,
  titleToBody: 9,
  bodyToAvatar: 23,
  avatar: 91,
  avatarToLabel: 14,
  labelToField: 7,
  fieldToLabel: 15,
  fieldToButton: 35,
  buttonToCaption: 11,
};

export default function ProfileSetup() {
  const router = useRouter();
  const { t, completeProfile, signIn, user } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v, hero } = useResponsive();
  const [name, setName] = useState('');
  const [city, setCity] = useState(user.city);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const avatarSize = hero(REF.avatar);

  const finish = () => {
    completeProfile({ name: name || 'Amina Trabelsi', city: city || 'Paris' });
    signIn(user.phone);
    router.replace('/(tabs)/home');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top, v(REF.headerTop)),
          paddingHorizontal: gutter,
          paddingBottom: insets.bottom + v(spacing.xxl),
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignSelf: 'flex-start' }}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
        </View>

        <Text style={[styles.title, { marginTop: v(REF.headerToTitle) }]}>Almost there!</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          A friendly profile helps neighbours trust you.
        </Text>

        <View style={[styles.avatarWrap, { marginTop: v(REF.bodyToAvatar) }]}>
          <View style={[styles.avatar, { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }]}>
            <Text style={[styles.avatarInitial, { fontSize: avatarSize * 0.4 }]}>
              {(name.trim()[0] ?? 'A').toUpperCase()}
            </Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Add a photo" style={styles.cameraBadge}>
            <Icon name="camera" size={15} color={colors.white} />
          </Pressable>
        </View>

        <Text style={[styles.label, { marginTop: v(REF.avatarToLabel) }]}>FIRST NAME</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Amina"
          placeholderTextColor={colors.faint}
          style={[styles.field, { marginTop: v(REF.labelToField) }]}
          accessibilityLabel="First name"
        />

        <Text style={[styles.label, { marginTop: v(REF.fieldToLabel) }]}>CITY</Text>
        <TextInput
          value={city}
          onChangeText={setCity}
          placeholder="Paris, France"
          placeholderTextColor={colors.faint}
          style={[styles.field, { marginTop: v(REF.labelToField) }]}
          accessibilityLabel="City"
        />

        <Button
          label="Start exploring"
          variant="coral"
          onPress={finish}
          style={{ marginTop: v(REF.fieldToButton) }}
        />
        <Text style={[styles.caption, { marginTop: v(REF.buttonToCaption) }]}>
          You can verify your identity later for a badge.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: font.serifBold,
    fontSize: 27,
    lineHeight: 33,
    color: colors.ink,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.muted,
  },
  avatarWrap: {
    alignSelf: 'center',
  },
  avatar: {
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontFamily: font.serifBold,
    color: colors.cream,
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: font.semibold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.8,
    color: colors.muted,
  },
  field: {
    height: 54,
    minWidth: 0,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: spacing.lg,
    fontFamily: font.regular,
    fontSize: 15,
    color: colors.ink,
  },
  caption: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.faint,
    textAlign: 'center',
  },
});
