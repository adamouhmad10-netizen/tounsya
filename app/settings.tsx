import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../src/state/AppState';
import { colors, font, radius } from '../src/theme/tokens';
import { useResponsive } from '../src/theme/responsive';
import { CircleButton, Toggle } from '../src/components/ui';

/**
 * Settings — rebuilt to the approved SVG `05-settings 1.svg` (390x844).
 *
 * Measured geometry:
 *   header        back circle x20 + centred "Settings" at y51
 *   LANGUAGE      label y121; segmented control 350x46 at y142 (sand track,
 *                 white selected pill)
 *   PRIVACY       label y215; three 72-tall cards at y235 / y317 / y399 with a
 *                 title, supporting text and a toggle
 *   NOTIFICATIONS label y501; three 52-tall cards at y521 / y579 / y637 with a
 *                 single label + toggle
 *   Sign out      coral, centred, y729
 *
 * Toggle ON = teal, OFF = tan (colors.lineStrong) — matching the SVG exactly.
 */
const REF = {
  frame: 390,
  gutter: 20,
  headerTop: 51,
  headerToLangLabel: 16,
  langLabelToControl: 10,
  controlHeight: 46,
  controlToPrivacyLabel: 25,
  privacyCardHeight: 72,
  privacyCardGap: 10,
  privacyToNotifLabel: 28,
  notifCardHeight: 52,
  notifCardGap: 6,
  notifToSignout: 38,
};

export default function Settings() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const {
    t, language, setLanguage, signOut,
    matchingEnabled, setMatchingEnabled, anonymousMode, setAnonymousMode,
  } = useApp();

  const [showCity, setShowCity] = useState(true);
  const [notifReplies, setNotifReplies] = useState(true);
  const [notifEvents, setNotifEvents] = useState(true);
  const [notifMatching, setNotifMatching] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);

  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, v(REF.headerTop)), paddingHorizontal: gutter }]}>
        <CircleButton icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/profile'))} />
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: insets.bottom + v(28) }}
        showsVerticalScrollIndicator={false}
      >
        {/* LANGUAGE */}
        <Text style={[styles.sectionLabel, { marginTop: v(REF.headerToLangLabel) }]}>LANGUAGE</Text>
        <View style={[styles.segment, { marginTop: v(REF.langLabelToControl) }]}>
          {(['en', 'fr'] as const).map((l) => {
            const active = language === l;
            return (
              <Pressable
                key={l}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setLanguage(l)}
                style={({ pressed }) => [styles.segmentItem, active && styles.segmentItemActive, pressed && !active && { opacity: 0.7 }]}
              >
                <Text style={[styles.segmentLabel, active ? styles.segmentLabelActive : styles.segmentLabelIdle]}>
                  {l === 'en' ? 'English' : 'Français'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* PRIVACY */}
        <Text style={[styles.sectionLabel, { marginTop: v(REF.controlToPrivacyLabel) }]}>PRIVACY</Text>
        <View style={{ marginTop: v(REF.langLabelToControl), gap: REF.privacyCardGap }}>
          <SettingCard
            title="Matching"
            subtitle={`Off by default — currently ${matchingEnabled ? 'enabled' : 'disabled'}`}
            value={matchingEnabled}
            onChange={setMatchingEnabled}
          />
          <SettingCard
            title="Show city on my posts"
            subtitle="Helps neighbours find you"
            value={showCity}
            onChange={setShowCity}
          />
          <SettingCard
            title="Anonymous mode available"
            subtitle="Requires alternate contact info"
            value={anonymousMode}
            onChange={setAnonymousMode}
          />
        </View>

        {/* NOTIFICATIONS */}
        <Text style={[styles.sectionLabel, { marginTop: v(REF.privacyToNotifLabel) }]}>NOTIFICATIONS</Text>
        <View style={{ marginTop: v(REF.langLabelToControl), gap: REF.notifCardGap }}>
          <SettingCard title="Replies & answers" value={notifReplies} onChange={setNotifReplies} compact />
          <SettingCard title="Events near me" value={notifEvents} onChange={setNotifEvents} compact />
          <SettingCard title="Matching" value={notifMatching} onChange={setNotifMatching} compact />
        </View>

        {/* Sign out */}
        <Pressable
          accessibilityRole="button"
          onPress={() => setConfirmOut(true)}
          hitSlop={8}
          style={({ pressed }) => [{ marginTop: v(REF.notifToSignout), alignSelf: 'center' }, pressed && { opacity: 0.6 }]}
        >
          <Text style={styles.signOut}>Sign out</Text>
        </Pressable>
      </ScrollView>

      {/* Sign-out confirmation dialog */}
      <Modal transparent visible={confirmOut} animationType="fade" onRequestClose={() => setConfirmOut(false)}>
        <Pressable style={styles.scrim} onPress={() => setConfirmOut(false)} accessibilityLabel="Dismiss">
          <Pressable style={styles.dialog} onPress={() => {}}>
            <Text style={styles.dialogTitle}>Sign out?</Text>
            <Text style={styles.dialogBody}>You can sign back in anytime with your phone number.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setConfirmOut(false);
                signOut();
                router.replace('/welcome');
              }}
              style={({ pressed }) => [styles.dialogPrimary, pressed && { opacity: 0.9 }]}
            >
              <Text style={styles.dialogPrimaryLabel}>Sign out</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setConfirmOut(false)}
              style={({ pressed }) => [styles.dialogCancel, pressed && { opacity: 0.6 }]}
            >
              <Text style={styles.dialogCancelLabel}>Cancel</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

/** One settings card: title (+ optional subtitle) with a trailing toggle. */
function SettingCard({
  title, subtitle, value, onChange, compact,
}: {
  title: string; subtitle?: string; value: boolean; onChange: (v: boolean) => void; compact?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      style={({ pressed }) => [styles.card, { height: compact ? 52 : 72 }, pressed && { opacity: 0.96 }]}
    >
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.cardTitle} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={styles.cardSubtitle} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      <View pointerEvents="none">
        <Toggle value={value} onChange={onChange} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 8,
  },
  headerTitle: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
  sectionLabel: {
    fontFamily: font.semibold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.8,
    color: colors.muted,
  },
  // Language segmented control.
  segment: {
    flexDirection: 'row',
    height: REF.controlHeight,
    borderRadius: REF.controlHeight / 2,
    backgroundColor: colors.sand,
    padding: 4,
  },
  segmentItem: {
    flex: 1,
    borderRadius: (REF.controlHeight - 8) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentItemActive: {
    backgroundColor: colors.white,
  },
  segmentLabel: { fontFamily: font.semibold, fontSize: 14 },
  segmentLabelActive: { color: colors.ink },
  segmentLabelIdle: { color: colors.muted },
  // Setting cards.
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
  },
  cardTitle: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  cardSubtitle: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted, marginTop: 2 },
  signOut: { fontFamily: font.semibold, fontSize: 15, color: colors.coralInk },
  // Confirmation dialog.
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(16,26,38,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  dialog: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 22,
  },
  dialogTitle: { fontFamily: font.serifBold, fontSize: 20, lineHeight: 26, color: colors.ink, textAlign: 'center' },
  dialogBody: {
    fontFamily: font.regular, fontSize: 14, lineHeight: 20, color: colors.muted,
    textAlign: 'center', marginTop: 8,
  },
  dialogPrimary: {
    height: 50,
    borderRadius: radius.pill,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  dialogPrimaryLabel: { fontFamily: font.semibold, fontSize: 15, color: colors.white },
  dialogCancel: { height: 44, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  dialogCancelLabel: { fontFamily: font.semibold, fontSize: 14, color: colors.blue },
});
