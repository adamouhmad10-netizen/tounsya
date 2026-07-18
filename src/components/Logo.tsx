import React from 'react';
import { Text, View } from 'react-native';
import { colors, font } from '../theme/tokens';
import { TounsyaMark } from './TounsyaLogo';

/**
 * Brand mark wrapper. The mark itself is the approved handshake-and-Tunisia
 * logo (see TounsyaLogo.tsx). On dark surfaces it sits on a cream tile so the
 * navy arm keeps its contrast. Swap the mark in one place if it evolves.
 */
export function LogoMark({ size = 64, onDark = false }: { size?: number; onDark?: boolean }) {
  if (!onDark) {
    return <TounsyaMark size={size} />;
  }
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 3.6,
        backgroundColor: colors.cream,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TounsyaMark size={size * 0.82} />
    </View>
  );
}

export function LogoLockup({
  markSize = 72,
  onDark = false,
  tagline = 'AHLA W SAHLA',
}: {
  markSize?: number;
  onDark?: boolean;
  tagline?: string | null;
}) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: markSize + 36,
          height: markSize + 36,
          borderRadius: (markSize + 36) / 3.4,
          backgroundColor: onDark ? colors.cream : colors.white,
          borderWidth: onDark ? 0 : 1,
          borderColor: colors.line,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 18,
        }}
      >
        <TounsyaMark size={markSize} />
      </View>
      <Text
        style={{
          fontFamily: font.serif,
          fontSize: 34,
          color: onDark ? colors.onDark : colors.ink,
          letterSpacing: 0.5,
        }}
      >
        Tounsya
      </Text>
      {tagline ? (
        <Text
          style={{
            fontFamily: font.semibold,
            fontSize: 11,
            letterSpacing: 3.4,
            marginTop: 8,
            color: onDark ? 'rgba(255,247,232,0.55)' : colors.muted,
          }}
        >
          {tagline}
        </Text>
      ) : null}
    </View>
  );
}
