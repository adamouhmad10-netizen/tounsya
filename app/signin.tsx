import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderBar, BottomSheet, Button } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { TounsyaMark } from '../src/components/TounsyaLogo';
import { useT } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';

const countryCodes = [
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+216', flag: '🇹🇳', name: 'Tunisia' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+32', flag: '🇧🇪', name: 'Belgium' },
  { code: '+1', flag: '🇨🇦', name: 'Canada' },
];

export default function SignIn() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const [country, setCountry] = useState(countryCodes[0]);
  const [phone, setPhone] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const valid = phone.replace(/\D/g, '').length >= 8;
  const goOtp = () => router.push({ pathname: '/otp', params: { phone: `${country.code} ${phone}` } });

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar
          right={
            <View style={{ width: 44, alignItems: 'flex-end' }}>
              <TounsyaMark size={44} />
            </View>
          }
        />
        <Text style={[type.overline, { color: colors.coral, marginTop: spacing.lg }]}>BIENVENUE</Text>
        <Text style={[type.display, { marginTop: 6, marginBottom: spacing.sm }]}>{t.signInTitle}</Text>
        <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xxxl }]}>{t.signInBody}</Text>

        <Text style={[type.overline, { marginBottom: 7 }]}>{t.phoneNumber}</Text>
        <View style={styles.phoneRow}>
          <Pressable onPress={() => setPickerOpen(true)} accessibilityRole="button" accessibilityLabel="Country code" style={styles.codeButton}>
            <Text style={{ fontSize: 16 }}>{country.flag}</Text>
            <Text style={[type.bodyMedium]}>{country.code}</Text>
            <Icon name="chevronDown" size={15} color={colors.muted} />
          </Pressable>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="6 45 12 88 30"
            placeholderTextColor={colors.faint}
            keyboardType="phone-pad"
            style={styles.phoneInput}
            accessibilityLabel={t.phoneNumber}
          />
        </View>

        <Button label={t.continue} variant="dark" disabled={!valid} onPress={goOtp} style={{ marginTop: spacing.xl }} />

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={[type.caption, { color: colors.faint }]}>OR</Text>
          <View style={styles.orLine} />
        </View>

        <Button label={t.continueWhatsApp} variant="secondary" icon="whatsapp" onPress={goOtp} />

        <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.xxl, color: colors.faint, lineHeight: 17 }]}>
          By continuing you accept our Terms of Use{'\n'}and Privacy Policy.
        </Text>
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
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  codeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 54,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
  },
  phoneInput: {
    flex: 1,
    height: 54,
    borderRadius: radius.md,
    borderWidth: 1.4,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: spacing.lg,
    fontFamily: font.medium,
    fontSize: 16,
    color: colors.ink,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.xl,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.line,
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
