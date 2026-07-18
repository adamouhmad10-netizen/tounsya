import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { HeaderBar, BottomSheet, Button } from '../src/components/ui';
import { Icon } from '../src/components/Icon';
import { cities } from '../src/data/mock';
import { useApp } from '../src/state/AppState';
import { colors, radius, spacing, type } from '../src/theme/tokens';

function MapIllustration() {
  return (
    <View style={styles.mapWrap}>
      <Svg width={220} height={150} viewBox="0 0 220 150">
        <Circle cx={110} cy={70} r={60} fill={colors.tealSoft} />
        <Circle cx={110} cy={70} r={38} fill={colors.teal} opacity={0.25} />
        <Path d="M110 40 C 96 40 88 51 88 62 C 88 76 110 96 110 96 C 110 96 132 76 132 62 C 132 51 124 40 110 40 Z" fill={colors.coral} />
        <Circle cx={110} cy={61} r={8} fill={colors.cream} />
        <Circle cx={48} cy={110} r={5} fill={colors.blue} />
        <Circle cx={178} cy={44} r={5} fill={colors.amber} />
        <Circle cx={168} cy={116} r={5} fill={colors.teal} />
      </Svg>
    </View>
  );
}

export default function LocationSetup() {
  const router = useRouter();
  const { t, completeProfile } = useApp();
  const insets = useSafeAreaInsets();
  const [cityOpen, setCityOpen] = useState(false);

  const proceed = (city?: string) => {
    if (city) completeProfile({ city });
    router.push('/profile-setup');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream, paddingTop: insets.top + 8, paddingHorizontal: spacing.xl }}>
      <HeaderBar />
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <MapIllustration />
        <Text style={[type.display, { textAlign: 'center', marginBottom: spacing.sm }]}>{t.locationTitle}</Text>
        <Text style={[type.body, { color: colors.muted, textAlign: 'center', marginBottom: spacing.xxxl, alignSelf: 'center', maxWidth: 300 }]}>
          {t.locationBody}
        </Text>
        <Button label={t.useLocation} icon="mapPin" onPress={() => proceed('Paris')} />
        <Button label={t.chooseCity} variant="secondary" onPress={() => setCityOpen(true)} style={{ marginTop: spacing.md }} />
        <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.xl, color: colors.faint, maxWidth: 300, alignSelf: 'center' }]}>
          Your exact position is never shared — members only see your city and approximate distance.
        </Text>
      </View>

      <BottomSheet visible={cityOpen} onClose={() => setCityOpen(false)} title="Choose your city">
        {cities.map((c) => (
          <Pressable
            key={c}
            accessibilityRole="button"
            onPress={() => {
              setCityOpen(false);
              proceed(c);
            }}
            style={({ pressed }) => [styles.cityRow, pressed && { backgroundColor: colors.sand }]}
          >
            <Icon name="mapPin" size={16} color={colors.blue} />
            <Text style={[type.bodyMedium, { flex: 1 }]}>{c}</Text>
            <Icon name="chevronRight" size={16} color={colors.faint} />
          </Pressable>
        ))}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 13,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
});
