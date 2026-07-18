import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Illustration } from '../../src/components/Illustration';
import { Button, HeaderBar } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';

/**
 * Matching gate — Rencontre is opt-in and off by default.
 * Members must explicitly enable it; until then this is the only screen.
 */
export default function MatchingGate() {
  const router = useRouter();
  const { t, matchingEnabled } = useApp();
  const insets = useSafeAreaInsets();

  if (matchingEnabled) return <Redirect href="/matching/deck" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream, paddingTop: insets.top + 8 }}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <HeaderBar />
      </View>
      <View style={{ flex: 1, paddingHorizontal: spacing.xxl, justifyContent: 'center' }}>
        <LinearGradient
          colors={[colors.pink, colors.coral]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <Illustration name="flower" width={300} height={190} />
        </LinearGradient>

        <Text style={[type.overline, { textAlign: 'center', color: colors.pink, marginTop: spacing.xxl }]}>
          OPT-IN · {t.disabledUntilEnable.toUpperCase()}
        </Text>
        <Text style={[type.display, { textAlign: 'center', marginTop: 6 }]}>{t.matchingGateTitle}</Text>
        <Text style={[type.body, { color: colors.muted, textAlign: 'center', marginTop: spacing.sm, alignSelf: 'center', maxWidth: 300 }]}>
          {t.matchingGateBody}
        </Text>
      </View>

      <View style={{ paddingHorizontal: spacing.xxl, paddingBottom: insets.bottom + 28 }}>
        <Button label={t.enableMatching} variant="gradient" onPress={() => router.push('/matching/setup')} />
        <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.md, color: colors.faint }]}>
          {t.matchingOffNote}
        </Text>
        <Button label="Not now" variant="ghost" onPress={() => router.back()} style={{ marginTop: spacing.xs }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radius.xl + 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    height: 210,
  },
});
