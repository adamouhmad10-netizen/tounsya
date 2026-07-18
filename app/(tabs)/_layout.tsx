import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon, type IconName } from '../../src/components/Icon';
import { CreateSheet } from '../../src/components/CreateSheet';
import { useT } from '../../src/state/AppState';
import { colors, font, layout, shadow } from '../../src/theme/tokens';

const tabIcons: Record<string, IconName> = {
  home: 'home',
  explore: 'compass',
  messages: 'message',
  profile: 'user',
};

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

function TabBar({ state, navigation, onCreate }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const t = useT();
  const labels: Record<string, string> = {
    home: t.home,
    explore: t.explore,
    messages: t.messages,
    profile: t.profile,
  };
  const routes = state.routes.filter((r) => tabIcons[r.name]);
  const left = routes.slice(0, 2);
  const right = routes.slice(2);

  const renderTab = (route: (typeof routes)[number]) => {
    const index = state.routes.findIndex((r) => r.key === route.key);
    const focused = state.index === index;
    return (
      <Pressable
        key={route.key}
        accessibilityRole="button"
        accessibilityState={focused ? { selected: true } : {}}
        accessibilityLabel={labels[route.name]}
        onPress={() => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        }}
        style={styles.tab}
      >
        <Icon name={tabIcons[route.name]} size={22} color={focused ? colors.navy : colors.faint} strokeWidth={focused ? 2.2 : 1.7} />
        <Text style={[styles.tabLabel, focused && { color: colors.navy, fontFamily: font.semibold }]}>
          {labels[route.name]}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, Platform.OS === 'web' ? 10 : 8) }]}>
      {left.map(renderTab)}
      <View style={styles.createSlot}>
        <Pressable accessibilityRole="button" accessibilityLabel={t.create} onPress={onCreate} style={styles.createButton}>
          <LinearGradient
            colors={[colors.coral, colors.pink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <Icon name="plus" size={26} color={colors.white} strokeWidth={2.4} />
        </Pressable>
      </View>
      {right.map(renderTab)}
    </View>
  );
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

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderColor: colors.line,
    maxWidth: layout.maxWidth,
    width: '100%',
    alignSelf: 'center',
    ...shadow.float,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    minHeight: layout.touch,
    paddingTop: 2,
  },
  tabLabel: {
    fontFamily: font.medium,
    fontSize: 10.5,
    color: colors.faint,
  },
  createSlot: {
    width: 76,
    alignItems: 'center',
  },
  createButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginTop: -26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: colors.cream,
    ...shadow.float,
  },
});
