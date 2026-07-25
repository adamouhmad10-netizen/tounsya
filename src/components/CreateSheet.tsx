import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, font, radius, spacing } from '../theme/tokens';
import { useT } from '../state/AppState';
import { Icon, type IconName } from './Icon';
import { BottomSheet } from './ui';

interface CreateOption {
  path: string;
  icon: IconName;
  title: string;
  body: string;
  bg: string;
}

export function CreateSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const t = useT();

  const go = (path: string) => {
    onClose();
    setTimeout(() => router.push(path as never), 220);
  };

  const options: CreateOption[] = [
    { path: '/create/offer', icon: 'gift', title: 'OFFER', body: t.offerSheetHint, bg: colors.teal },
    { path: '/create/request', icon: 'search', title: 'REQUEST', body: t.requestSheetHint, bg: colors.blue },
    { path: '/create/post', icon: 'message', title: t.communityPost, body: t.communityPostHint, bg: colors.coral },
    { path: '/create/event', icon: 'calendar', title: t.createEvent, body: t.eventSheetHint, bg: colors.amber },
  ];

  return (
    <BottomSheet visible={visible} onClose={onClose} title={t.postSomething}>
      {options.map((o) => (
        <Pressable
          key={o.path}
          onPress={() => go(o.path)}
          accessibilityRole="button"
          accessibilityLabel={`${o.title}. ${o.body}`}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={[styles.icon, { backgroundColor: o.bg }]}>
            <Icon name={o.icon} size={21} color={colors.white} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.title} numberOfLines={1}>{o.title}</Text>
            <Text style={styles.body} numberOfLines={1}>{o.body}</Text>
          </View>
          <Icon name="chevronRight" size={18} color={colors.faint} />
        </Pressable>
      ))}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm,
    minHeight: 68,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: font.bold,
    fontSize: 14.5,
    letterSpacing: 0.6,
    color: colors.ink,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 1,
  },
});
