import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { TounsyaMark } from '../src/components/TounsyaLogo';
import { Button } from '../src/components/ui';
import { useApp } from '../src/state/AppState';
import { colors, font, layout, spacing } from '../src/theme/tokens';

// ---------------------------------------------------------------------------
// The supplied world map (assets/world-map.png, original kept in project root).
// Background is pure white and Tunisia's red is #C90F10 — both matched exactly.
// ---------------------------------------------------------------------------
const MAP_BG = '#FFFFFF';
const ROUTE_RED = '#C90F10';
const MAP_IMG = require('../assets/world-map.png');
/** Intrinsic dimensions of the map image — the SVG overlay shares this viewBox. */
const MAP_W = 2000;
const MAP_H = 1250;
/** Center of the red Tunisia silhouette, measured from the image pixels. */
const TUNIS = { x: 973, y: 632 };

/** Destinations in map-image coordinates. Every route starts in Tunisia. */
const DESTS = [
  { x: 915, y: 552 },   // France
  { x: 1006, y: 578 },  // Italy
  { x: 963, y: 494 },   // Germany
  { x: 921, y: 488 },   // Belgium
  { x: 540, y: 350 },   // Canada
  { x: 495, y: 560 },   // United States
  { x: 1180, y: 700 },  // Gulf region
  { x: 1660, y: 1030 }, // Australia
];

interface RouteGeo {
  d: string;
  length: number;
  samples: { x: number; y: number }[];
}

function buildRoute(dest: { x: number; y: number }): RouteGeo {
  const dx = dest.x - TUNIS.x;
  const dy = dest.y - TUNIS.y;
  const dist = Math.hypot(dx, dy) || 1;
  let nx = -dy / dist;
  let ny = dx / dist;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const k = Math.min(dist * 0.28, 170);
  const cx = (TUNIS.x + dest.x) / 2 + nx * k;
  const cy = (TUNIS.y + dest.y) / 2 + ny * k;
  const samples: { x: number; y: number }[] = [];
  let length = 0;
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const mt = 1 - t;
    const x = mt * mt * TUNIS.x + 2 * mt * t * cx + t * t * dest.x;
    const y = mt * mt * TUNIS.y + 2 * mt * t * cy + t * t * dest.y;
    if (i > 0) {
      const p = samples[i - 1];
      length += Math.hypot(x - p.x, y - p.y);
    }
    samples.push({ x, y });
  }
  return { d: `M${TUNIS.x} ${TUNIS.y} Q${cx} ${cy} ${dest.x} ${dest.y}`, length, samples };
}

const ROUTES = DESTS.map(buildRoute);

/** Sequential stagger: each route draws in its own window of the 4 s timeline. */
function routeT(globalP: number, index: number) {
  const start = index * 0.095;
  const dur = 0.32;
  return Math.max(0, Math.min(1, (globalP - start) / dur));
}

function RouteOverlay({ progress }: { progress: number }) {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      preserveAspectRatio="xMidYMid meet"
      pointerEvents="none"
    >
      {ROUTES.map((r, i) => {
        const t = routeT(progress, i);
        if (t <= 0) return null;
        const settled = progress >= 1;
        const dot = r.samples[Math.min(24, Math.floor(t * 24))];
        const end = r.samples[24];
        return (
          <React.Fragment key={i}>
            <Path
              d={r.d}
              fill="none"
              stroke={ROUTE_RED}
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray={`${r.length}`}
              strokeDashoffset={r.length * (1 - t)}
              opacity={settled ? 0.5 : 0.85}
            />
            {t < 0.99 ? (
              <Circle cx={dot.x} cy={dot.y} r={13} fill={ROUTE_RED} />
            ) : (
              <Circle cx={end.x} cy={end.y} r={14} fill={ROUTE_RED} opacity={settled ? 0.75 : 1} />
            )}
          </React.Fragment>
        );
      })}
    </Svg>
  );
}

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { language, setLanguage, t } = useApp();
  const { width: winW } = useWindowDimensions();
  const frameW = Math.min(winW, layout.maxWidth);
  const mapW = Math.round(frameW * 0.9); // ~85–92% of available width
  const mapH = Math.round((mapW * MAP_H) / MAP_W);

  const routesVal = useRef(new Animated.Value(0)).current;
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const id = routesVal.addListener(({ value }) => {
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          setProgress(value);
        });
      }
    });
    return () => {
      routesVal.removeListener(id);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [routesVal]);

  useEffect(() => {
    let cancelled = false;
    const reduceCheck =
      Platform.OS === 'web'
        ? Promise.resolve(
            typeof window !== 'undefined' &&
              !!window.matchMedia &&
              window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          )
        : AccessibilityInfo.isReduceMotionEnabled?.() ?? Promise.resolve(false);
    reduceCheck.then((reduced) => {
      if (cancelled) return;
      if (reduced) {
        routesVal.setValue(1);
        setProgress(1);
        return;
      }
      // Plays once (~4 s), no loop; routes stay visible in a subtle static state.
      Animated.timing(routesVal, {
        toValue: 1,
        duration: 4000,
        delay: 350,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: false,
      }).start();
    });
    // Safety net: whatever happens to the frame loop, settle into the final
    // static state right after the 4 s timeline (idempotent).
    const settle = setTimeout(() => setProgress((p) => (p < 1 ? 1 : p)), 4800);
    return () => {
      cancelled = true;
      clearTimeout(settle);
    };
  }, [routesVal]);

  return (
    <View style={{ flex: 1, backgroundColor: MAP_BG }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 22,
          paddingHorizontal: spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Small static logo — not animated */}
        <View style={{ alignItems: 'center' }}>
          <TounsyaMark size={68} />
          <Text style={styles.wordmark}>Tounsya</Text>
        </View>

        <View style={{ flex: 1 }} />

        {/* Supplied world map with the route overlay, perfectly aligned */}
        <View style={{ width: mapW, height: mapH, alignSelf: 'center' }}>
          <Image
            source={MAP_IMG}
            style={{ width: mapW, height: mapH, resizeMode: 'contain' }}
            accessibilityLabel="World map with Tunisia highlighted in red"
          />
          <RouteOverlay progress={progress} />
        </View>

        <Text style={styles.tagline}>Connecting Tunisians, wherever they are.</Text>

        <View style={{ flex: 1 }} />

        <Button label={t.getStarted} variant="dark" onPress={() => router.push('/onboarding')} />
        <Button
          label={t.haveAccount}
          variant="secondary"
          onPress={() => router.push('/signin')}
          style={{ marginTop: spacing.md }}
        />
        <View style={styles.langRow}>
          {(['fr', 'en'] as const).map((l) => (
            <Pressable
              key={l}
              onPress={() => setLanguage(l)}
              accessibilityRole="button"
              accessibilityState={{ selected: language === l }}
              hitSlop={8}
            >
              <Text style={[styles.lang, language === l && styles.langActive]}>
                {l === 'fr' ? 'Français' : 'English'}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wordmark: {
    fontFamily: font.serif,
    fontSize: 27,
    color: colors.ink,
    marginTop: spacing.sm,
    letterSpacing: 0.4,
  },
  tagline: {
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  langRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  lang: {
    fontFamily: font.medium,
    fontSize: 13.5,
    color: colors.faint,
    paddingVertical: 6,
  },
  langActive: {
    color: colors.navy,
    fontFamily: font.semibold,
    textDecorationLine: 'underline',
  },
});
