import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { fundraisers } from '../../src/data/mock';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Icon } from '../../src/components/Icon';
import { Avatar, Button, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';

/**
 * Fundraiser detail — built to the approved frame `02-fundraiser-detail 1.png`
 * (390x844):
 *
 *   hero        sand banner y0..210, back + share circles, a decorative arc
 *   chip        "Official · verified organizer" teal pill
 *   title       serif, 2 lines
 *   progress    bar + "€X raised of €Y goal" (coral) + "N donors"
 *   story       three lines of copy
 *   donors      "RECENT DONORS" + avatar rows
 *   note        pale blue "Donations happen on the organizer's external page."
 *   cta         coral "Donate on official page ↗"
 */
const REF = { frame: 390, gutter: 20, heroHeight: 210 };

/** The navy→amber→coral arc drawn across the hero in the frame. */
function HeroArc({ width }: { width: number }) {
  const w = width;
  return (
    <Svg width={w} height={90} viewBox={`0 0 ${w} 90`}>
      <Path d={`M46 78 C ${w * 0.28} 30 ${w * 0.4} 30 ${w / 2} 45`} stroke={colors.navy} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d={`M${w / 2} 45 C ${w * 0.6} 30 ${w * 0.72} 30 ${w - 46} 78`} stroke={colors.coral} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Circle cx={w / 2} cy={45} r={11} fill={colors.amber} />
    </Svg>
  );
}

export default function FundraiserDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useApp();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const item = fundraisers.find((f) => f.id === id);

  if (!item) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Fundraiser not found" actionLabel="Back" onAction={() => router.replace('/fundraisers')} />
      </Screen>
    );
  }

  const pct = Math.min(1, item.collected / item.target);
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + v(24) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={{ height: v(REF.heroHeight), backgroundColor: colors.sand, justifyContent: 'center' }}>
          <HeroArc width={frameW} />
        </View>

        <View style={{ paddingHorizontal: gutter, marginTop: 12 }}>
          <View style={styles.chip}>
            <Icon name="shield" size={13} color={colors.tealDeep} />
            <Text style={styles.chipLabel}>
              {item.official ? 'Official' : 'Community'}{item.organizerVerified ? ' · verified organizer' : ''}
            </Text>
          </View>

          <Text style={styles.title}>{item.title}</Text>

          {/* Progress */}
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${Math.round(pct * 100)}%` }]} />
          </View>
          <View style={styles.progressRow}>
            <Text style={styles.raised} numberOfLines={1}>
              {item.currency}{item.collected.toLocaleString()} <Text style={styles.raisedSub}>raised of {item.currency}{item.target.toLocaleString()} goal</Text>
            </Text>
            <Text style={styles.donors}>{item.contributors} donors</Text>
          </View>

          <Text style={styles.story}>{item.story}</Text>

          <Text style={styles.donorsLabel}>RECENT DONORS</Text>
          {item.supporters.slice(0, 2).map((sup, i) => (
            <View key={i} style={styles.donorRow}>
              <Avatar
                initial={sup.name === 'Anonymous' ? '·' : sup.name[0]}
                color={sup.name === 'Anonymous' ? colors.faint : [colors.navy, colors.teal, colors.coral][i % 3]}
                size={34}
              />
              <Text style={styles.donorText} numberOfLines={1}>
                {sup.name} · {item.currency}{sup.amount} · {sup.timeAgo}
              </Text>
            </View>
          ))}

          <View style={styles.note}>
            <Icon name="info" size={16} color={colors.blue} />
            <Text style={styles.noteText}>Donations happen on the organizer’s external page.</Text>
          </View>

          <Button
            label="Donate on official page"
            variant="coral"
            iconRight="externalLink"
            onPress={() => Linking.openURL(item.externalUrl).catch(() => {})}
            style={{ marginTop: v(20) }}
          />
        </View>
      </ScrollView>

      {/* Floating hero controls */}
      <View style={[styles.heroControls, { top: insets.top + 12, left: gutter, right: gutter }]} pointerEvents="box-none">
        <CircleButton icon="arrowLeft" label={t.back} onPress={() => (router.canGoBack() ? router.back() : router.replace('/fundraisers'))} />
        <CircleButton icon="share" label={t.share} onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    height: 24,
    paddingHorizontal: 12,
    borderRadius: radius.chip,
    backgroundColor: colors.tealSoft,
  },
  chipLabel: { fontFamily: font.semibold, fontSize: 11.5, color: colors.tealDeep },
  title: {
    fontFamily: font.serifBold,
    fontSize: 26,
    lineHeight: 33,
    color: colors.ink,
    marginTop: 16,
  },
  track: {
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.sand,
    marginTop: 22,
    overflow: 'hidden',
  },
  fill: { height: 9, borderRadius: 5, backgroundColor: colors.coral },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 12,
  },
  raised: { flex: 1, minWidth: 0, fontFamily: font.serifBold, fontSize: 22, lineHeight: 27, color: colors.coralDeep },
  raisedSub: { fontFamily: font.regular, fontSize: 14, color: colors.muted },
  donors: { fontFamily: font.regular, fontSize: 14, color: colors.muted, flexShrink: 0 },
  story: {
    fontFamily: font.regular,
    fontSize: 13.5,
    lineHeight: 20,
    color: colors.ink,
    marginTop: 18,
  },
  donorsLabel: {
    fontFamily: font.semibold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.muted,
    marginTop: 22,
  },
  donorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 14,
  },
  donorText: { flex: 1, minWidth: 0, fontFamily: font.regular, fontSize: 14, color: colors.ink },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.blueSoft,
    borderRadius: radius.tile,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginTop: 22,
  },
  noteText: { flex: 1, minWidth: 0, fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.blue },
  heroControls: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
