import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheet, Button, CircleButton } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { TounsyaMark } from '../src/components/TounsyaLogo';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';

const countryCodes = [
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+216', flag: '🇹🇳', name: 'Tunisia' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+32', flag: '🇧🇪', name: 'Belgium' },
  { code: '+1', flag: '🇨🇦', name: 'Canada' },
];

/**
 * Sign in — built to the approved Figma frame `04-signin` (390x844):
 * back button and logo mark on one row, a red eyebrow, the serif headline,
 * two lines of body copy, the phone field, a coral primary CTA, an "or"
 * divider and the WhatsApp alternative.
 */
const REF = {
  gutter: 20,
  headerTop: 53,
  headerToEyebrow: 85,
  eyebrowToTitle: 11,
  titleToBody: 8,
  bodyToLabel: 35,
  labelToField: 8,
  fieldToButton: 25,
  buttonToDivider: 29,
  dividerToWhatsapp: 19,
  whatsappToLegal: 18,
};

export default function SignIn() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const [country, setCountry] = useState(countryCodes[0]);
  const [phone, setPhone] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const gutter = Math.round((frameW * REF.gutter) / 390);
  const valid = phone.replace(/\D/g, '').length >= 8;
  const goOtp = () => router.push({ pathname: '/otp', params: { phone: `${country.code} ${phone}` } });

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
        <View style={styles.headerRow}>
          <CircleButton icon="chevronLeft" label={t.back} onPress={() => router.back()} />
          <TounsyaMark size={62} />
        </View>

        <Text style={[styles.eyebrow, { marginTop: v(REF.headerToEyebrow) }]}>BIENVENUE</Text>
        <Text style={[styles.title, { marginTop: v(REF.eyebrowToTitle) }]}>{t.signInTitle}</Text>
        <Text style={[styles.body, { marginTop: v(REF.titleToBody) }]}>{t.signInBody}</Text>

        <Text style={[styles.label, { marginTop: v(REF.bodyToLabel) }]}>PHONE NUMBER</Text>
        <View style={[styles.phoneRow, { marginTop: v(REF.labelToField) }]}>
          <Pressable onPress={() => setPickerOpen(true)} accessibilityRole="button" accessibilityLabel="Country code" style={styles.codeButton}>
            <Text style={{ fontSize: 16 }}>{country.flag}</Text>
            <Text style={[type.bodyMedium]}>{country.code}</Text>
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

        <Button
          label={t.sendCode}
          variant="coral"
          disabled={!valid}
          onPress={goOtp}
          style={{ marginTop: v(REF.fieldToButton) }}
        />

        <View style={[styles.orRow, { marginTop: v(REF.buttonToDivider) }]}>
          <View style={styles.orLine} />
          <Text style={styles.orLabel}>or</Text>
          <View style={styles.orLine} />
        </View>

        <Button
          label={t.continueWhatsApp}
          variant="secondary"
          icon="whatsapp"
          onPress={goOtp}
          style={{ marginTop: v(REF.dividerToWhatsapp) }}
        />

        <Text style={[styles.legal, { marginTop: v(REF.whatsappToLegal) }]}>{t.legalNotice}</Text>
      </ScrollView>

      <BottomSheet visible={pickerOpen} onClose={() => setPickerOpen(false)} title="Country code">
        {countryCodes.map((c) => (
          <Pressable
            key={c.code}
            accessibilityRole="button"
            onPress={() => {
              setCountry(c);
              setPickerOpen(false);
            }}
            style={({ pressed }) => [styles.countryRow, pressed && { backgroundColor: colors.sand }]}
          >
            <Text style={{ fontSize: 19 }}>{c.flag}</Text>
            <Text style={[type.bodyMedium, { flex: 1 }]}>{c.name}</Text>
            <Text style={type.smallMedium}>{c.code}</Text>
            {country.code === c.code && <Icon name="check" size={17} color={colors.teal} />}
          </Pressable>
        ))}
      </BottomSheet>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontFamily: font.semibold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.4,
    color: colors.crimson,
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 32,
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
    fontSize: 16,
    color: colors.ink,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.line,
  },
  orLabel: {
    fontFamily: font.regular,
    fontSize: 14,
    color: colors.faint,
  },
  legal: {
    fontFamily: font.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.faint,
    textAlign: 'center',
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 13,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
});
