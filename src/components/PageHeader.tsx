import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, font } from '../theme/tokens';
import { useResponsive } from '../theme/responsive';
import { CircleButton } from './ui';
import type { IconName } from './Icon';

/**
 * The section-page header used by the approved frames `01-events-list`,
 * `01-travelers` and `01-fundraisers` — identical geometry in all three:
 *
 *   back circle   x19  y51  44x44   (+ optional action circle on the right)
 *   coral eyebrow x20  y121 ~10 tall
 *   serif title   x20  y140
 *
 * Screens supply their own filter row and content below.
 */
export const PAGE_HEADER_REF = {
  top: 51,
  buttonToEyebrow: 23,
  eyebrowToTitle: 2,
  titleToContent: 21,
};

export function PageHeader({
  eyebrow,
  title,
  action,
  onBack,
}: {
  eyebrow: string;
  title: string;
  action?: { icon: IconName; label: string; onPress: () => void };
  onBack?: () => void;
}) {
  const router = useRouter();
  const { v } = useResponsive();
  return (
    <View>
      <View style={styles.row}>
        <CircleButton
          icon="chevronLeft"
          label="Back"
          onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home')))}
        />
        {action ? (
          <CircleButton icon={action.icon} label={action.label} onPress={action.onPress} />
        ) : null}
      </View>
      <Text style={[styles.eyebrow, { marginTop: v(PAGE_HEADER_REF.buttonToEyebrow) }]}>{eyebrow}</Text>
      <Text style={[styles.title, { marginTop: v(PAGE_HEADER_REF.eyebrowToTitle) }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontFamily: font.semibold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.9,
    color: colors.coral,
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 30,
    lineHeight: 38,
    color: colors.ink,
  },
});
