import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import { Button, Card, Chip, HeaderBar, Screen, Toggle } from '../../src/components/ui';

export default function MatchingSettings() {
  const router = useRouter();
  const { setMatchingEnabled } = useApp();
  const [distance, setDistance] = useState('25 km');
  const [ageRange, setAgeRange] = useState('24–34');
  const [visible, setVisible] = useState(true);
  const [verifiedOnly, setVerifiedOnly] = useState(true);

  const disable = () => {
    setMatchingEnabled(false);
    router.replace('/(tabs)/profile');
  };

  return (
    <Screen>
      <HeaderBar title="Matching settings" />

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Distance</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl, flexWrap: 'wrap' }}>
        {['10 km', '25 km', '50 km', 'Anywhere'].map((d) => (
          <Chip key={d} label={d} selected={distance === d} onPress={() => setDistance(d)} />
        ))}
      </View>

      <Text style={[type.overline, { marginBottom: spacing.sm }]}>Age range</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl, flexWrap: 'wrap' }}>
        {['20–28', '24–34', '30–42', 'Open'].map((a) => (
          <Chip key={a} label={a} selected={ageRange === a} onPress={() => setAgeRange(a)} />
        ))}
      </View>

      <Card padded={false} style={{ marginBottom: spacing.xl }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium}>Visible in Discover</Text>
            <Text style={type.caption}>Pause anytime — your profile is hidden instantly</Text>
          </View>
          <Toggle value={visible} onChange={setVisible} />
        </View>
        <View style={{ height: 1, backgroundColor: colors.line }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium}>Verified members only</Text>
            <Text style={type.caption}>Only see and be seen by verified identities</Text>
          </View>
          <Toggle value={verifiedOnly} onChange={setVerifiedOnly} />
        </View>
      </Card>

      <Button label="Disable Matching" variant="coral" icon="x" onPress={disable} />
      <Text style={[type.caption, { textAlign: 'center', marginTop: spacing.md, color: colors.faint, lineHeight: 17 }]}>
        Disabling removes your Rencontre profile from Discover.{'\n'}Your matches and chats are kept until you delete them.
      </Text>
    </Screen>
  );
}
