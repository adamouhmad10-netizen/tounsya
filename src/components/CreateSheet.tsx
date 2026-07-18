import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, font, radius, spacing, type } from '../theme/tokens';
import { useT } from '../state/AppState';
import { Icon } from './Icon';
import { BottomSheet } from './ui';

export function CreateSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const t = useT();

  const go = (path: string) => {
    onClose();
    setTimeout(() => router.push(path as never), 220);
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title={t.postSomething}>
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Pressable
          onPress={() => go('/create/offer')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.bigCard, { backgroundColor: colors.teal }, pressed && styles.pressed]}
        >
          <View style={styles.bigIcon}>
            <Icon name="gift" size={20} color={colors.white} />
          </View>
          <Text style={styles.bigTitle}>OFFER</Text>
          <Text style={styles.bigBody}>{t.offerCreateHint}</Text>
        </Pressable>
        <Pressable
          onPress={() => go('/create/request')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.bigCard, { backgroundColor: colors.blue }, pressed && styles.pressed]}
        >
          <View style={styles.bigIcon}>
            <Icon name="search" size={20} color={colors.white} />
          </View>
          <Text style={styles.bigTitle}>REQUEST</Text>
          <Text style={styles.bigBody}>{t.requestCreateHint}</Text>
        </Pressable>
      </View>

      <Text style={[type.overline, { marginTop: spacing.xl, marginBottom: spacing.md }]}>{t.orShareMoment}</Text>
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Pressable
          onPress={() => go('/create/moment')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.smallAction, pressed && styles.pressed]}
        >
          <Icon name="camera" size={17} color={colors.ink} />
          <Text style={styles.smallLabel}>{t.photoMoment}</Text>
        </Pressable>
        <Pressable
          onPress={() => go('/create/event')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.smallAction, pressed && styles.pressed]}
        >
          <Icon name="calendar" size={17} color={colors.ink} />
          <Text style={styles.smallLabel}>{t.createEvent}</Text>
        </Pressable>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  bigCard: {
    flex: 1,
    borderRadius: radius.xl,
    padding: spacing.lg,
    minHeight: 150,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.985 }] },
  bigIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  bigTitle: {
    fontFamily: font.bold,
    fontSize: 16,
    letterSpacing: 1.4,
    color: colors.white,
    marginBottom: 5,
  },
  bigBody: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: 'rgba(255,255,255,0.85)',
  },
  smallAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderColor: colors.line,
  },
  smallLabel: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: colors.ink,
  },
});
