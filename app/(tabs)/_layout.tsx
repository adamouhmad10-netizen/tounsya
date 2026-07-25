import React, { useState } from 'react';
import { Tabs } from 'expo-router';
import { CreateSheet } from '../../src/components/CreateSheet';
import { BottomNavBar, type TabKey } from '../../src/components/BottomNavigation';
import { useT } from '../../src/state/AppState';
import { colors } from '../../src/theme/tokens';

/** Minimal structural typing for the pieces of the tab-bar props we use. */
interface TabBarProps {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: {
    // Method syntax keeps these bivariant so the real navigation object is assignable.
    emit(e: { type: 'tabPress'; target?: string; canPreventDefault?: boolean }): { defaultPrevented: boolean };
    navigate(name: string): void;
  };
  onCreate: () => void;
}

const TAB_KEYS: TabKey[] = ['home', 'explore', 'messages', 'profile'];

/** Adapts the navigator's tab state to the shared BottomNavBar. */
function TabBar({ state, navigation, onCreate }: TabBarProps) {
  const t = useT();
  const label: Record<TabKey, string> = { home: t.home, explore: t.explore, messages: t.messages, profile: t.profile };
  const items = state.routes
    .filter((r) => (TAB_KEYS as string[]).includes(r.name))
    .map((route) => {
      const index = state.routes.findIndex((r) => r.key === route.key);
      const focused = state.index === index;
      return {
        key: route.name as TabKey,
        label: label[route.name as TabKey],
        active: focused,
        onPress: () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        },
      };
    });
  return <BottomNavBar items={items} onCreate={onCreate} />;
}

export default function TabsLayout() {
  const [createOpen, setCreateOpen] = useState(false);
  return (
    <>
      <Tabs
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.cream } }}
        tabBar={(props) => <TabBar {...props} onCreate={() => setCreateOpen(true)} />}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="explore" />
        <Tabs.Screen name="messages" />
        <Tabs.Screen name="profile" />
      </Tabs>
      <CreateSheet visible={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}
