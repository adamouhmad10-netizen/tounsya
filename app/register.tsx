import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, CircleButton } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

const countryCodes = [
  { code: '+33', flag: '🇫🇷' },
  { code: '+216', flag: '🇹🇳' },
  { code: '+39', flag: '🇮🇹' },
  { code: '+49', flag: '🇩🇪' },
];

/**
 * Create account — built to the approved Figma frame `05-register` (390x844):
 * back button, serif headline, one line of body copy, a name field, the phone
 * row, a pale teal explainer note, a coral CTA and a link back to sign in.
 */
const REF = {
  gutter: 20,
  headerTop: 51,
  headerToTitle: 40,
  titleToBody: 9,
  bodyToLabel: 27,
  labelToField: 7,
  fieldToLabel: 14,
  fieldToNote: 25,
  noteToButton: 35,
  buttonToLink: 25,
};

export default function Register() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [name, setName] = useState('');
  const [country, setCountry] = useState(countryCodes[0]);
  const [phone, setPhone] = useState('');

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const valid = phone.replace(/\D/g, '').length >= 8;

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

        <Text style={[styles.title, { marginTop: v(REF.headerToTitle) }]}>Create your account</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>
          Phone-first — your number is your key.
        </Text>

        <Text style={[styles.label, { marginTop: v(REF.bodyToLabel) }]}>FULL NAME</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g. Amina Trabelsi"
          placeholderTextColor={colors.faint}
          style={[styles.field, { marginTop: v(REF.labelToField) }]}
          accessibilityLabel="Full name"
        />

        <Text style={[styles.label, { marginTop: v(REF.fieldToLabel) }]}>PHONE NUMBER</Text>
        <View style={[styles.phoneRow, { marginTop: v(REF.labelToField) }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Country code"
            onPress={() => {
              const i = countryCodes.findIndex((c) => c.code === country.code);
              setCountry(countryCodes[(i + 1) % countryCodes.length]);
            }}
            style={styles.codeButton}
          >
            <Text style={{ fontSize: 16 }}>{country.flag}</Text>
            <Text style={type.bodyMedium}>{country.code}</Text>
          </Pressable>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="6 12 34 56 78"
            placeholderTextColor={colors.faint}
            keyboardType="phone-pad"
            style={styles.phoneInput}
            accessibilityLabel={t.phoneNumber}
          />
        </View>

        <View style={[styles.note, { marginTop: v(REF.fieldToNote) }]}>
          <Icon name="shield" size={17} color={colors.tealDeep} />
          <Text style={styles.noteText}>
            Why phone? It keeps profiles real and lets us detect your location for nearby help.
          </Text>
        </View>

        <Button
          label={t.continue}
          variant="coral"
          disabled={!valid}
          onPress={() => router.push({ pathname: '/otp', params: { phone: `${country.code} ${phone}` } })}
          style={{ marginTop: v(REF.noteToButton) }}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/signin')}
          hitSlop={8}
          style={{ marginTop: v(REF.buttonToLink), alignSelf: 'center' }}
        >
          <Text style={styles.link}>Already a member? Sign in</Text>
        </Pressable>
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
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  codeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 54,
    flexShrink: 0,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
  },
  phoneInput: {
    flex: 1,
    minWidth: 0,
    height: 54,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: spacing.lg,
    fontFamily: font.regular,
    fontSize: 15,
    color: colors.ink,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.tealSoft,
    borderRadius: radius.lg,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  noteText: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.blue,
  },
  link: {
    fontFamily: font.semibold,
    fontSize: 14.5,
    color: colors.blue,
  },
});
