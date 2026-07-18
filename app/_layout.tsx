import React from 'react';
import { Platform, View } from 'react-native';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import {
  Fraunces_600SemiBold,
  Fraunces_600SemiBold_Italic,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { AppStateProvider } from '../src/state/AppState';
import { colors, layout } from '../src/theme/tokens';

/**
 * On web the app renders inside a centered, phone-width canvas so the client
 * can review it comfortably in a browser. Admin & showcase routes opt out and
 * use the full desktop width.
 */
function Frame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const fullWidth = pathname.startsWith('/admin') || pathname.startsWith('/showcase');
  if (Platform.OS !== 'web' || fullWidth) {
    return <View style={{ flex: 1, backgroundColor: colors.cream }}>{children}</View>;
  }
  return (
    <View style={{ flex: 1, backgroundColor: '#0B1F33', alignItems: 'center' }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: layout.maxWidth,
          backgroundColor: colors.cream,
          overflow: 'hidden',
        }}
      >
        {children}
      </View>
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_600SemiBold_Italic,
    Fraunces_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: colors.navyDeep }} />;
  }

  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <StatusBar style="dark" />
        <Frame>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.cream },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="index" options={{ animation: 'fade' }} />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            <Stack.Screen name="match-celebration" options={{ animation: 'fade', presentation: 'transparentModal' }} />
          </Stack>
        </Frame>
      </AppStateProvider>
    </SafeAreaProvider>
  );
}
