import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/state/AppState';
import { colors, radius, spacing, type } from '../src/theme/tokens';
import { Card, HeaderBar, Row, Screen, Toggle } from '../src/components/ui';

export default function Settings() {
  const router = useRouter();
  const { t, language, setLanguage, user, signOut } = useApp();
  const [notifNew, setNotifNew] = useState(true);
  const [notifMessages, setNotifMessages] = useState(true);
  const [notifEvents, setNotifEvents] = useState(false);
  const [shareCity, setShareCity] = useState(true);

  return (
    <Screen>
      <HeaderBar title={t.settings} />

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Language / Langue</Text>
      <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl }}>
        {(['en', 'fr'] as const).map((l) => (
          <Pressable
            key={l}
            onPress={() => setLanguage(l)}
            accessibilityRole="button"
            accessibilityState={{ selected: language === l }}
            style={[styles.langOption, language === l && styles.langOptionActive]}
          >
            <Text style={[type.bodyMedium, language === l && { color: colors.white }]}>
              {l === 'en' ? 'English' : 'Français'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Notifications</Text>
      <Card padded={false} style={{ marginBottom: spacing.xl }}>
        <View style={styles.toggleRow}>
          <Text style={[type.bodyMedium, { flex: 1 }]}>New offers & requests near me</Text>
          <Toggle value={notifNew} onChange={setNotifNew} />
        </View>
        <View style={styles.divider} />
        <View style={styles.toggleRow}>
          <Text style={[type.bodyMedium, { flex: 1 }]}>Messages</Text>
          <Toggle value={notifMessages} onChange={setNotifMessages} />
        </View>
        <View style={styles.divider} />
        <View style={styles.toggleRow}>
          <Text style={[type.bodyMedium, { flex: 1 }]}>Event reminders</Text>
          <Toggle value={notifEvents} onChange={setNotifEvents} />
        </View>
      </Card>

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Privacy & location</Text>
      <Card padded={false} style={{ marginBottom: spacing.xl }}>
        <View style={styles.toggleRow}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium}>Show my city on posts</Text>
            <Text style={type.caption}>Exact location is never shared</Text>
          </View>
          <Toggle value={shareCity} onChange={setShareCity} />
        </View>
        <View style={styles.divider} />
        <Row icon="mapPin" label="My area" value={user.city} onPress={() => {}} />
        <View style={styles.divider} />
        <Row icon="phone" label="Contact methods" value="Chat · WhatsApp" onPress={() => {}} />
        <View style={styles.divider} />
        <Row icon="lock" label="Security & sessions" onPress={() => {}} />
      </Card>

      <Card padded={false}>
        <Row
          icon="logOut"
          label={t.signOut}
          danger
          onPress={() => {
            signOut();
            router.replace('/welcome');
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  langOption: {
    flex: 1,
    height: 48,
    borderRadius: radius.pill,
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
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
  },
});
