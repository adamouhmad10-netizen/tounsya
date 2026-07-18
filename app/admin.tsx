import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fundraisers as baseFundraisers } from '../src/data/mock';
import { LogoMark } from '../src/components/Logo';
import { Icon, type IconName } from '../src/components/Icon';
import { ProgressBar } from '../src/components/ui';
import { colors, font, radius, shadow, spacing, type } from '../src/theme/tokens';

/**
 * Lightweight web-admin experience (desktop-first). Reachable at /admin.
 * Simulated data & actions — no backend.
 */

type Section = 'overview' | 'fundraisers' | 'partners' | 'moderation';

const partnerOffers = [
  { id: 'po1', kind: 'Flight', title: 'Tunisair spring sale — Paris ⇄ Tunis from €89', partner: 'Tunisair', status: 'Published', clicks: 1240 },
  { id: 'po2', kind: 'Hotel', title: 'Dar El Jeld Hotel & Spa — diaspora rate −20%', partner: 'Dar El Jeld', status: 'Published', clicks: 486 },
  { id: 'po3', kind: 'Banking', title: 'BIAT non-resident account — open remotely', partner: 'BIAT', status: 'Draft', clicks: 0 },
];

const initialReports = [
  { id: 'r1', target: 'Offer · “Cheap iPhones from duty free”', reason: 'Scam or fraud', reporter: 'Nour H.', age: '2h' },
  { id: 'r2', target: 'Member · anonymous poster (Brussels)', reason: 'Spam or duplicate', reporter: 'Mehdi K.', age: '6h' },
  { id: 'r3', target: 'Moment · off-topic promotion', reason: 'Inappropriate content', reporter: 'Sarah M.', age: '1d' },
];

function StatCard({ icon, label, value, delta, tint }: { icon: IconName; label: string; value: string; delta: string; tint: string }) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: tint }]}>
        <Icon name={icon} size={20} color={colors.navy} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statDelta}>{delta}</Text>
    </View>
  );
}

export default function Admin() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [section, setSection] = useState<Section>('overview');
  const [reports, setReports] = useState(initialReports);
  const [funds, setFunds] = useState(baseFundraisers);
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [offers, setOffers] = useState(partnerOffers);

  const nav: { id: Section; label: string; icon: IconName }[] = [
    { id: 'overview', label: 'Overview', icon: 'grid' },
    { id: 'fundraisers', label: 'Fundraisers', icon: 'heart' },
    { id: 'partners', label: 'Partner offers', icon: 'briefcase' },
    { id: 'moderation', label: 'Moderation', icon: 'flag' },
  ];

  const publishFundraiser = () => {
    if (newTitle.trim().length < 3) return;
    setFunds((f) => [
      {
        ...baseFundraisers[0],
        id: `new-${Date.now()}`,
        title: newTitle.trim(),
        official: true,
        collected: 0,
        target: Number(newTarget) || 10000,
        contributors: 0,
        daysLeft: 30,
      },
      ...f,
    ]);
    setNewTitle('');
    setNewTarget('');
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.cream, paddingTop: insets.top }}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 36 }}>
          <LogoMark size={36} onDark />
          <View>
            <Text style={{ fontFamily: font.serif, fontSize: 19, color: colors.onDark }}>Tounsya</Text>
            <Text style={{ fontFamily: font.medium, fontSize: 11, color: colors.onDarkMuted }}>Admin console</Text>
          </View>
        </View>
        {nav.map((n) => (
          <Pressable
            key={n.id}
            onPress={() => setSection(n.id)}
            accessibilityRole="button"
            style={[styles.navItem, section === n.id && styles.navItemActive]}
          >
            <Icon name={n.icon} size={17} color={section === n.id ? colors.navy : colors.onDarkMuted} />
            <Text style={[styles.navLabel, section === n.id && { color: colors.navy, fontFamily: font.semibold }]}>
              {n.label}
            </Text>
          </Pressable>
        ))}
        <View style={{ flex: 1 }} />
        <Pressable onPress={() => router.push('/showcase')} accessibilityRole="button" style={styles.navItem}>
          <Icon name="image" size={17} color={colors.onDarkMuted} />
          <Text style={styles.navLabel}>Screen showcase</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/')} accessibilityRole="button" style={styles.navItem}>
          <Icon name="arrowLeft" size={17} color={colors.onDarkMuted} />
          <Text style={styles.navLabel}>Back to app</Text>
        </Pressable>
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 32 }}>
        {section === 'overview' && (
          <>
            <Text style={styles.pageTitle}>Dashboard overview</Text>
            <View style={styles.statRow}>
              <StatCard icon="users" label="Active users (30d)" value="4,218" delta="▲ 12% vs last month" tint={colors.tealSoft} />
              <StatCard icon="gift" label="Offers live" value="1,032" delta="▲ 8%" tint={colors.greenSoft} />
              <StatCard icon="search" label="Requests live" value="647" delta="▲ 15%" tint={colors.blueSoft} />
              <StatCard icon="heart" label="Raised via fundraisers" value="€24,860" delta="3 active campaigns" tint={colors.coralSoft} />
            </View>

            <Text style={styles.sectionLabel}>Community pulse</Text>
            <View style={styles.panel}>
              {[
                ['New members this week', '316'],
                ['Matches made (Rencontre)', '89'],
                ['Parcels delivered by travelers', '54'],
                ['Events happening this month', '12'],
                ['Open moderation reports', String(reports.length)],
              ].map(([k, v]) => (
                <View key={k} style={styles.pulseRow}>
                  <Text style={[type.body, { flex: 1 }]}>{k}</Text>
                  <Text style={[type.subheading]}>{v}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {section === 'fundraisers' && (
          <>
            <Text style={styles.pageTitle}>Fundraisers</Text>
            <Text style={styles.sectionLabel}>Publish an official fundraiser</Text>
            <View style={[styles.panel, { flexDirection: 'row', gap: 12, alignItems: 'center', flexWrap: 'wrap' }]}>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="Fundraiser title…"
                placeholderTextColor={colors.faint}
                style={[styles.input, { flex: 2, minWidth: 220 }]}
              />
              <TextInput
                value={newTarget}
                onChangeText={setNewTarget}
                placeholder="Target (€)"
                placeholderTextColor={colors.faint}
                keyboardType="numeric"
                style={[styles.input, { flex: 1, minWidth: 120 }]}
              />
              <Pressable onPress={publishFundraiser} accessibilityRole="button" style={styles.primaryBtn}>
                <Text style={styles.primaryBtnText}>Publish official</Text>
              </Pressable>
            </View>

            <Text style={styles.sectionLabel}>All fundraisers</Text>
            <View style={styles.panel}>
              {funds.map((f, i) => (
                <View key={f.id} style={[styles.fundRow, i > 0 && { borderTopWidth: 1, borderColor: colors.line }]}>
                  <View style={{ flex: 2, minWidth: 200 }}>
                    <Text style={type.bodyMedium} numberOfLines={1}>{f.title}</Text>
                    <Text style={type.caption}>
                      {f.official ? 'Official · Tounsya Solidarity' : `Community · ${f.organizer}`} · {f.contributors} contributors
                    </Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 140 }}>
                    <ProgressBar value={Math.min(1, f.collected / f.target)} height={6} />
                    <Text style={[type.caption, { marginTop: 4 }]}>
                      {f.currency}{f.collected.toLocaleString()} / {f.currency}{f.target.toLocaleString()}
                    </Text>
                  </View>
                  <Pressable accessibilityRole="button" style={styles.ghostBtn}>
                    <Text style={styles.ghostBtnText}>{f.official ? 'Edit' : 'Review'}</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </>
        )}

        {section === 'partners' && (
          <>
            <Text style={styles.pageTitle}>Partner offers</Text>
            <Text style={[type.body, { color: colors.muted, marginBottom: 20, maxWidth: 640 }]}>
              Flights, hotels and banking services shown to members as sponsored cards. All offers redirect to the
              partner’s site — no transactions happen in Tounsya.
            </Text>
            <View style={styles.panel}>
              {offers.map((o, i) => (
                <View key={o.id} style={[styles.fundRow, i > 0 && { borderTopWidth: 1, borderColor: colors.line }]}>
                  <View style={[styles.kindPill, o.kind === 'Flight' ? { backgroundColor: colors.tealSoft } : o.kind === 'Hotel' ? { backgroundColor: colors.amberSoft } : { backgroundColor: colors.blueSoft }]}>
                    <Text style={styles.kindPillText}>{o.kind}</Text>
                  </View>
                  <View style={{ flex: 2, minWidth: 220 }}>
                    <Text style={type.bodyMedium} numberOfLines={1}>{o.title}</Text>
                    <Text style={type.caption}>{o.partner} · external redirect · {o.clicks.toLocaleString()} clicks</Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      setOffers((cur) => cur.map((x) => (x.id === o.id ? { ...x, status: x.status === 'Published' ? 'Draft' : 'Published' } : x)))
                    }
                    style={[styles.ghostBtn, o.status === 'Published' && { backgroundColor: colors.greenSoft, borderColor: colors.green }]}
                  >
                    <Text style={[styles.ghostBtnText, o.status === 'Published' && { color: colors.green }]}>
                      {o.status === 'Published' ? 'Published ✓' : 'Publish'}
                    </Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </>
        )}

        {section === 'moderation' && (
          <>
            <Text style={styles.pageTitle}>Moderation queue</Text>
            {reports.length === 0 ? (
              <View style={[styles.panel, { alignItems: 'center', paddingVertical: 48 }]}>
                <Icon name="checkCircle" size={34} color={colors.green} />
                <Text style={[type.heading, { marginTop: 12 }]}>Queue is clear</Text>
                <Text style={type.small}>No open reports. Nice work.</Text>
              </View>
            ) : (
              <View style={styles.panel}>
                {reports.map((r, i) => (
                  <View key={r.id} style={[styles.fundRow, i > 0 && { borderTopWidth: 1, borderColor: colors.line }]}>
                    <View style={{ flex: 2, minWidth: 220 }}>
                      <Text style={type.bodyMedium} numberOfLines={1}>{r.target}</Text>
                      <Text style={type.caption}>
                        {r.reason} · reported by {r.reporter} · {r.age} ago
                      </Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setReports((cur) => cur.filter((x) => x.id !== r.id))}
                      style={[styles.ghostBtn, { borderColor: colors.coral }]}
                    >
                      <Text style={[styles.ghostBtnText, { color: colors.coralDeep }]}>Remove content</Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setReports((cur) => cur.filter((x) => x.id !== r.id))}
                      style={styles.ghostBtn}
                    >
                      <Text style={styles.ghostBtnText}>Dismiss</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            )}
          </>
        )}
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 232,
    backgroundColor: colors.navyDeep,
    paddingHorizontal: 18,
    paddingVertical: 28,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    marginBottom: 4,
  },
  navItemActive: {
    backgroundColor: colors.cream,
  },
  navLabel: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: colors.onDarkMuted,
  },
  pageTitle: {
    fontFamily: font.serif,
    fontSize: 28,
    color: colors.ink,
    marginBottom: 22,
  },
  sectionLabel: {
    ...type.overline,
    marginTop: 10,
    marginBottom: 10,
  },
  statRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 26,
  },
  statCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 20,
    minWidth: 200,
    flexGrow: 1,
    maxWidth: 280,
    ...shadow.card,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  statValue: {
    fontFamily: font.serif,
    fontSize: 26,
    color: colors.ink,
  },
  statLabel: {
    fontFamily: font.medium,
    fontSize: 12.5,
    color: colors.muted,
    marginTop: 3,
  },
  statDelta: {
    fontFamily: font.semibold,
    fontSize: 11.5,
    color: colors.green,
    marginTop: 8,
  },
  panel: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18,
    marginBottom: 22,
  },
  pulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  fundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 13,
    flexWrap: 'wrap',
  },
  input: {
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1.3,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: 14,
    fontFamily: font.regular,
    fontSize: 14,
    color: colors.ink,
  },
  primaryBtn: {
    height: 46,
    borderRadius: radius.pill,
    backgroundColor: colors.coral,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: font.semibold,
    fontSize: 13.5,
    color: colors.white,
  },
  ghostBtn: {
    height: 38,
    borderRadius: radius.pill,
    borderWidth: 1.3,
    borderColor: colors.line,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  ghostBtnText: {
    fontFamily: font.semibold,
    fontSize: 12.5,
    color: colors.ink,
  },
  kindPill: {
    borderRadius: radius.pill,
    paddingVertical: 5,
    paddingHorizontal: 12,
  },
  kindPillText: {
    fontFamily: font.semibold,
    fontSize: 11.5,
    color: colors.navy,
  },
});
