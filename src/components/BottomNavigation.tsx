import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from './Icon';
import { CreateSheet } from './CreateSheet';
import { useT } from '../state/AppState';
import { colors, font, layout } from '../theme/tokens';

/** The four tabs, in order, with the centre Create button between 2 and 3. */
export type TabKey = 'home' | 'explore' | 'messages' | 'profile';

const TAB_ICON: Record<TabKey, IconName> = {
  home: 'home',
  explore: 'compass',
  messages: 'message',
  profile: 'user',
};

const TAB_ROUTE: Record<TabKey, string> = {
  home: '/(tabs)/home',
  explore: '/(tabs)/explore',
  messages: '/(tabs)/messages',
  profile: '/(tabs)/profile',
};

interface BarItem {
  key: TabKey;
  label: string;
  active: boolean;
  onPress: () => void;
}

/**
 * Presentational bottom-nav bar — the single source of truth for how the bar
 * looks (frame `01-home 1`: 390x88 at y756, hairline top, coral active, centre
 * Create button 60x60 overlapping by 18). Used by the tab navigator's tab bar
 * AND by standalone stack screens via `BottomNavigation`, so every screen's bar
 * is pixel-identical.
 */
export function BottomNavBar({ items, onCreate }: { items: BarItem[]; onCreate: () => void }) {
  const insets = useSafeAreaInsets();
  const t = useT();
  const left = items.slice(0, 2);
  const right = items.slice(2);

  const renderTab = (item: BarItem) => (
    <Pressable
      key={item.key}
      accessibilityRole="button"
      accessibilityState={item.active ? { selected: true } : {}}
      accessibilityLabel={item.label}
      onPress={item.onPress}
      style={styles.tab}
    >
      <Icon name={TAB_ICON[item.key]} size={20} color={item.active ? colors.coral : colors.steel} />
      <Text style={[styles.tabLabel, item.active && { color: colors.coral, fontFamily: font.semibold }]}>
        {item.label}
      </Text>
    </Pressable>
  );

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 27) }]}>
      {left.map(renderTab)}
      <View style={styles.createSlot}>
        <Pressable accessibilityRole="button" accessibilityLabel={t.create} onPress={onCreate} style={styles.createButton}>
          <Icon name="plus" size={26} color={colors.white} />
        </Pressable>
      </View>
      {right.map(renderTab)}
    </View>
  );
}

/**
 * Standalone bottom navigation for stack screens (Chat, etc.) that live outside
 * the `(tabs)` group. Navigates with the router, keeps the given tab active, and
 * owns its own Create sheet — same visual as the tab navigator's bar.
 */
export function BottomNavigation({ activeTab }: { activeTab: TabKey }) {
  const router = useRouter();
  const t = useT();
  const [createOpen, setCreateOpen] = useState(false);

  const label: Record<TabKey, string> = {
    home: t.home,
    explore: t.explore,
    messages: t.messages,
    profile: t.profile,
  };

  const items: BarItem[] = (['home', 'explore', 'messages', 'profile'] as TabKey[]).map((key) => ({
    key,
    label: label[key],
    active: key === activeTab,
    onPress: () => {
      if (key !== activeTab) router.replace(TAB_ROUTE[key] as never);
    },
  }));

  return (
    <>
      <BottomNavBar items={items} onCreate={() => setCreateOpen(true)} />
      <CreateSheet visible={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    // Frame `01-home 1`: 390x88 bar with a 1px #EADFC9 hairline, square corners.
    paddingTop: 16,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderColor: colors.border,
    maxWidth: layout.maxWidth,
    width: '100%',
    alignSelf: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 9,
    minHeight: layout.touch,
  },
  tabLabel: {
    fontFamily: font.medium,
    fontSize: 10,
    lineHeight: 13,
    color: colors.steel,
  },
  createSlot: {
    width: 64,
    alignItems: 'center',
  },
  createButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    // Frame: Create sits at y738 against a bar top of y756.
    marginTop: -35,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.coral,
    borderWidth: 3,
    borderColor: colors.white,
  },
});
