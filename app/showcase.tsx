import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LogoMark } from '../src/components/Logo';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';

/**
 * Development-only showcase: a labeled gallery of every screen for client
 * review. Screens open interactively in the real app. This route is not part
 * of the production navigation.
 */
const sections: { title: string; screens: { label: string; route: string; note?: string }[] }[] = [
  {
    title: 'A · Entry & authentication',
    screens: [
      { label: 'Splash', route: '/', note: 'auto-advances' },
      { label: 'Welcome / Splash reveal', route: '/welcome' },
      { label: 'Onboarding — Offer a hand', route: '/onboarding' },
      { label: 'Phone sign in', route: '/signin' },
      { label: 'OTP verification', route: '/otp' },
      { label: 'Location setup', route: '/location-setup' },
      { label: 'Basic profile setup', route: '/profile-setup' },
    ],
  },
  {
    title: 'B · Home & discovery',
    screens: [
      { label: 'Home', route: '/(tabs)/home' },
      { label: 'Tounsya AI assistant', route: '/ai' },
      { label: 'Explore (tabs, chips, filters)', route: '/(tabs)/explore' },
      { label: 'Community feed', route: '/community', note: 'moments · questions · info · recos' },
      { label: 'Community post — Question & Best Answer', route: '/community/cp2' },
      { label: 'Moments feed', route: '/moments' },
    ],
  },
  {
    title: 'C · Create',
    screens: [
      { label: 'Create offer', route: '/create/offer' },
      { label: 'Create request', route: '/create/request' },
      { label: 'Community post composer', route: '/create/post', note: '5 post types' },
      { label: 'Share a moment', route: '/create/moment' },
      { label: 'Create event', route: '/create/event' },
      { label: 'Create transport trip', route: '/create/transport' },
      { label: 'Publish success', route: '/create/success' },
    ],
  },
  {
    title: 'D · Housing',
    screens: [
      { label: 'Housing results', route: '/(tabs)/explore?category=housing' },
      { label: 'Housing detail (colocation)', route: '/listing/l1' },
      { label: 'Anonymous housing post', route: '/listing/l10' },
    ],
  },
  {
    title: 'E · Fundraisers',
    screens: [
      { label: 'Fundraisers list', route: '/fundraisers' },
      { label: 'Official fundraiser detail', route: '/fundraiser/f1' },
      { label: 'Community fundraiser detail', route: '/fundraiser/f3' },
    ],
  },
  {
    title: 'F · Events',
    screens: [
      { label: 'Events timeline', route: '/events' },
      { label: 'Event detail — picnic', route: '/event/e1' },
      { label: 'Event detail — concert (dark)', route: '/event/e2' },
    ],
  },
  {
    title: 'G · Travelers & transport',
    screens: [
      { label: 'Travelers hub', route: '/travelers' },
      { label: 'Trip detail — Paris → Tunis', route: '/trip/t1' },
      { label: 'Transport request detail', route: '/trip/t3' },
    ],
  },
  {
    title: 'H · Matching (opt-in)',
    screens: [
      { label: 'Matching gate (off by default)', route: '/matching' },
      { label: 'Discover deck', route: '/matching/deck', note: 'after enabling' },
      { label: 'It’s a Match', route: '/match-celebration' },
      { label: 'Matching settings', route: '/matching/settings' },
    ],
  },
  {
    title: 'I · Messaging & trust',
    screens: [
      { label: 'Inbox', route: '/(tabs)/messages' },
      { label: 'Chat with context card', route: '/chat/c1' },
      { label: 'Identity verification', route: '/verify' },
      { label: 'Report / block (in listing)', route: '/listing/l1' },
    ],
  },
  {
    title: 'J · Profile & settings',
    screens: [
      { label: 'Profile', route: '/(tabs)/profile' },
      { label: 'My offers / requests', route: '/my-posts' },
      { label: 'Saved items', route: '/saved' },
      { label: 'Settings (EN/FR)', route: '/settings' },
    ],
  },
  {
    title: 'K · Tunisian products',
    screens: [
      { label: 'Products marketplace', route: '/products' },
      { label: 'Product detail', route: '/product/p1' },
      { label: 'Seller profile', route: '/seller/aya' },
    ],
  },
  {
    title: 'L · Admin (web)',
    screens: [{ label: 'Admin dashboard', route: '/admin', note: 'desktop layout' }],
  },
];

export default function Showcase() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.navyDeep }} contentContainerStyle={{ padding: 32, paddingTop: insets.top + 32 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 }}>
        <LogoMark size={44} onDark />
        <View>
          <Text style={{ fontFamily: font.serif, fontSize: 30, color: colors.onDark }}>Tounsya — screen showcase</Text>
          <Text style={{ fontFamily: font.regular, fontSize: 14, color: colors.onDarkMuted, marginTop: 4 }}>
            Client review gallery · every screen opens interactively · not part of the production app
          </Text>
        </View>
      </View>

      {sections.map((s) => (
        <View key={s.title} style={{ marginTop: 28 }}>
          <Text style={styles.sectionTitle}>{s.title}</Text>
          <View style={styles.grid}>
            {s.screens.map((sc) => (
              <Pressable
                key={sc.label}
                accessibilityRole="button"
                onPress={() => router.push(sc.route as never)}
                style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
              >
                <Text style={styles.cardLabel}>{sc.label}</Text>
                <Text style={styles.cardRoute}>{sc.route}{sc.note ? ` · ${sc.note}` : ''}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: font.semibold,
    fontSize: 13,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.teal,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    backgroundColor: 'rgba(255,247,232,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,247,232,0.14)',
    borderRadius: radius.lg,
    paddingVertical: 16,
    paddingHorizontal: 18,
    minWidth: 220,
    flexGrow: 1,
    maxWidth: 340,
  },
  cardLabel: {
    fontFamily: font.semibold,
    fontSize: 14.5,
    color: colors.onDark,
  },
  cardRoute: {
    fontFamily: font.regular,
    fontSize: 12,
    color: colors.onDarkMuted,
    marginTop: 4,
  },
});
