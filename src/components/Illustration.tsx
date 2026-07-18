import React from 'react';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens';
import type { IllustrationName } from '../data/types';

interface Props {
  name: IllustrationName;
  width: number | string;
  height: number;
  /** Background tint behind the scene; scenes are drawn transparent by default */
  background?: string;
}

const C = colors;

/**
 * Original code-native illustration scenes inspired by the primary reference
 * boards: arched doors, sun & sea, bunting, dotted travel routes, olive
 * branches. Drawn on a 200×130 canvas and cropped with slice scaling.
 */
export function Illustration({ name, width, height, background = 'transparent' }: Props) {
  return (
    <Svg width={width as number} height={height} viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
      {background !== 'transparent' && <Rect x="0" y="0" width="200" height="130" fill={background} />}
      {scenes[name]}
    </Svg>
  );
}

const scenes: Record<IllustrationName, React.ReactNode> = {
  archDoor: (
    <G>
      <Circle cx="162" cy="26" r="13" fill={C.amber} />
      <Path d="M60 122 V64 C60 40 78 26 100 26 C122 26 140 40 140 64 V122 Z" fill={C.teal} />
      <Path d="M70 122 V66 C70 46 84 36 100 36 C116 36 130 46 130 66 V122 Z" fill={C.navy} />
      <Line x1="100" y1="40" x2="100" y2="120" stroke={C.teal} strokeWidth="3" />
      <Line x1="74" y1="78" x2="126" y2="78" stroke={C.teal} strokeWidth="2.4" />
      <Circle cx="92" cy="90" r="2.8" fill={C.amber} />
      {/* plant */}
      <Path d="M36 122 C36 106 30 102 30 92" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Ellipse cx="27" cy="90" rx="5" ry="8" fill={C.green} transform="rotate(-24 27 90)" />
      <Ellipse cx="38" cy="98" rx="4.4" ry="7" fill={C.green} transform="rotate(22 38 98)" />
      <Rect x="26" y="118" width="20" height="10" rx="3" fill={C.coral} />
    </G>
  ),
  archWindow: (
    <G>
      <Circle cx="40" cy="30" r="11" fill={C.amber} />
      <Path d="M72 118 V66 C72 46 86 34 100 34 C114 34 128 46 128 66 V118 Z" fill={C.coral} />
      <Path d="M80 118 V68 C80 52 90 42 100 42 C110 42 120 52 120 68 V118 Z" fill={C.cream} />
      <Line x1="100" y1="44" x2="100" y2="116" stroke={C.coral} strokeWidth="2.6" />
      <Line x1="82" y1="76" x2="118" y2="76" stroke={C.coral} strokeWidth="2.2" />
      <Path d="M140 118 C142 102 150 98 152 86" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Ellipse cx="154" cy="84" rx="5" ry="8" fill={C.green} transform="rotate(20 154 84)" />
      <Ellipse cx="144" cy="98" rx="4" ry="6.6" fill={C.green} transform="rotate(-18 144 98)" />
    </G>
  ),
  sunSea: (
    <G>
      <Path d="M30 54 C50 16 150 16 170 54" stroke={C.coral} strokeWidth="2.4" strokeDasharray="1 7" fill="none" strokeLinecap="round" />
      <Path d="M150 30 l7 -5 -2 8 z" fill={C.navy} />
      <Circle cx="64" cy="44" r="16" fill={C.amber} />
      <Path d="M0 70 Q 25 60 50 70 T 100 70 T 150 70 T 200 70 V130 H0 Z" fill={C.teal} />
      <Path d="M0 88 Q 25 78 50 88 T 100 88 T 150 88 T 200 88 V130 H0 Z" fill={C.blue} />
      <Path d="M0 106 Q 25 96 50 106 T 100 106 T 150 106 T 200 106 V130 H0 Z" fill={C.navy} />
    </G>
  ),
  bunting: (
    <G>
      <Path d="M0 26 Q 50 44 100 30 T 200 30" stroke={C.navy} strokeWidth="2" fill="none" />
      <Polygon points="22,32 34,34 24,48" fill={C.coral} />
      <Polygon points="58,37 70,37 60,52" fill={C.teal} />
      <Polygon points="96,33 108,32 100,48" fill={C.amber} />
      <Polygon points="136,30 148,30 140,45" fill={C.pink} />
      <Polygon points="172,30 184,31 176,46" fill={C.blue} />
      <Circle cx="100" cy="96" r="30" fill={C.amber} />
      <Path d="M56 130 Q 100 108 144 130 Z" fill={C.teal} />
    </G>
  ),
  picnic: (
    <G>
      <Circle cx="100" cy="58" r="26" fill={C.amber} />
      <Circle cx="100" cy="58" r="34" fill="none" stroke={C.coral} strokeWidth="2" strokeDasharray="2 8" />
      <Path d="M0 22 Q 50 38 100 26 T 200 24" stroke={C.navy} strokeWidth="2" fill="none" />
      <Polygon points="30,28 42,30 32,44" fill={C.coral} />
      <Polygon points="90,29 102,28 94,43" fill={C.teal} />
      <Polygon points="150,26 162,26 154,41" fill={C.pink} />
      <Path d="M0 104 Q 50 88 100 100 T 200 96 V130 H0 Z" fill={C.green} />
      <Rect x="76" y="96" width="48" height="18" rx="4" fill={C.cream} transform="rotate(-3 100 105)" />
      <Circle cx="90" cy="104" r="5" fill={C.coral} />
      <Circle cx="108" cy="102" r="4" fill={C.teal} />
    </G>
  ),
  concert: (
    <G>
      <Rect x="0" y="0" width="200" height="130" fill={C.navy} />
      <Circle cx="146" cy="38" r="18" fill={C.cream} />
      <Circle cx="140" cy="34" r="16" fill={C.navy} />
      <Circle cx="60" cy="70" r="8" fill={C.coral} />
      <Circle cx="60" cy="70" r="16" stroke={C.coral} strokeWidth="1.6" fill="none" opacity="0.7" />
      <Circle cx="60" cy="70" r="24" stroke={C.coral} strokeWidth="1.4" fill="none" opacity="0.45" />
      <Circle cx="60" cy="70" r="32" stroke={C.coral} strokeWidth="1.2" fill="none" opacity="0.25" />
      <Circle cx="112" cy="92" r="2" fill={C.cream} />
      <Circle cx="170" cy="80" r="1.6" fill={C.cream} />
      <Circle cx="30" cy="26" r="1.8" fill={C.cream} />
      <Circle cx="96" cy="18" r="1.4" fill={C.cream} />
    </G>
  ),
  nightSky: (
    <G>
      <Rect x="0" y="0" width="200" height="130" fill={C.navy} />
      <Circle cx="100" cy="66" r="10" fill={C.amber} />
      <Circle cx="100" cy="66" r="20" stroke={C.amber} strokeWidth="1.6" fill="none" opacity="0.6" />
      <Circle cx="100" cy="66" r="30" stroke={C.amber} strokeWidth="1.3" fill="none" opacity="0.4" />
      <Circle cx="100" cy="66" r="40" stroke={C.amber} strokeWidth="1" fill="none" opacity="0.22" />
      <Circle cx="40" cy="30" r="1.8" fill={C.cream} />
      <Circle cx="164" cy="36" r="1.5" fill={C.cream} />
      <Circle cx="150" cy="104" r="1.8" fill={C.cream} />
      <Circle cx="26" cy="96" r="1.4" fill={C.cream} />
    </G>
  ),
  flower: (
    <G>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <Ellipse key={a} cx="100" cy="42" rx="13" ry="26" fill={C.white} transform={`rotate(${a} 100 65)`} />
      ))}
      <Circle cx="100" cy="65" r="12" fill={C.amber} />
    </G>
  ),
  route: (
    <G>
      <Circle cx="34" cy="92" r="7" fill={C.teal} />
      <Circle cx="166" cy="40" r="7" fill={C.coral} />
      <Path d="M34 92 C 70 92 90 40 166 40" stroke={C.navy} strokeWidth="2.4" strokeDasharray="1 8" fill="none" strokeLinecap="round" />
      <G transform="rotate(18 112 62)">
        <Path d="M104 66 l14 -4 6 -6 c1.6 -1.6 4 -1.2 4.4 0 .6 1.2 0 2.8 -1.6 4.4 l-6 6 -4 14 -2 -1 -1 -9 -6 5 -.4 4 -2 1 -1 -5 -5 -1 1 -2 4 -.4 5 -6 -9 -1 z" fill={C.blue} />
      </G>
    </G>
  ),
  parcel: (
    <G>
      <Rect x="64" y="42" width="72" height="60" rx="8" fill={C.amber} />
      <Rect x="64" y="42" width="72" height="18" rx="8" fill={C.coral} />
      <Line x1="100" y1="42" x2="100" y2="102" stroke={C.cream} strokeWidth="5" />
      <Path d="M92 34 C 96 26 104 26 108 34" stroke={C.navy} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Circle cx="160" cy="34" r="10" fill={C.teal} />
      <Path d="M24 96 C 40 96 46 72 66 66" stroke={C.navy} strokeWidth="2" strokeDasharray="1 7" fill="none" strokeLinecap="round" />
    </G>
  ),
  oliveBranch: (
    <G>
      <Path d="M30 108 C 70 84 130 84 170 40" stroke={C.green} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <Ellipse cx="70" cy="88" rx="6" ry="11" fill={C.green} transform="rotate(-30 70 88)" />
      <Ellipse cx="104" cy="78" rx="6" ry="11" fill={C.green} transform="rotate(-38 104 78)" />
      <Ellipse cx="136" cy="62" rx="6" ry="11" fill={C.green} transform="rotate(-46 136 62)" />
      <Ellipse cx="92" cy="98" rx="6" ry="11" fill={C.green} transform="rotate(160 92 98)" />
      <Ellipse cx="124" cy="86" rx="6" ry="11" fill={C.green} transform="rotate(150 124 86)" />
      <Circle cx="82" cy="72" r="6.4" fill={C.navy} />
      <Circle cx="116" cy="58" r="6.4" fill={C.teal} />
      <Circle cx="148" cy="44" r="6.4" fill={C.navy} />
    </G>
  ),
  teapot: (
    <G>
      <Path d="M70 60 h56 c8 0 12 8 12 18 c0 16 -10 28 -40 28 c-30 0 -40 -12 -40 -28 c0 -10 4 -18 12 -18 z" fill={C.blue} />
      <Path d="M58 66 C 44 68 40 80 46 90 L 60 84" fill={C.blue} />
      <Path d="M126 70 C 140 72 144 84 134 94" stroke={C.blue} strokeWidth="6" fill="none" strokeLinecap="round" />
      <Rect x="88" y="48" width="20" height="10" rx="5" fill={C.navy} />
      <Circle cx="98" cy="44" r="5" fill={C.amber} />
      <Path d="M84 34 C 84 26 90 26 90 20" stroke={C.faint} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <Path d="M108 36 C 108 28 114 28 114 22" stroke={C.faint} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </G>
  ),
  ceramics: (
    <G>
      <Path d="M40 74 h52 a26 22 0 0 1 -52 0 z" fill={C.blue} />
      <Path d="M46 74 h40 a20 16 0 0 1 -40 0 z" fill={C.cream} />
      <Path d="M108 84 h56 a28 24 0 0 1 -56 0 z" fill={C.coral} />
      <Path d="M114 84 h44 a22 18 0 0 1 -44 0 z" fill={C.cream} />
      <Circle cx="66" cy="58" r="4" fill={C.coral} />
      <Circle cx="136" cy="68" r="4" fill={C.blue} />
      <Path d="M56 62 q10 -8 20 0" stroke={C.teal} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <Path d="M124 72 q12 -9 24 0" stroke={C.teal} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </G>
  ),
  jasmine: (
    <G>
      {[
        [60, 56], [100, 40], [140, 58], [80, 84], [122, 82],
      ].map(([x, y], i) => (
        <G key={i}>
          {[0, 72, 144, 216, 288].map((a) => (
            <Ellipse key={a} cx={x} cy={y - 9} rx="4.6" ry="9" fill={C.white} transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <Circle cx={x} cy={y} r="4.4" fill={C.amber} />
        </G>
      ))}
      <Path d="M52 104 C 90 92 120 96 150 102" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
    </G>
  ),
  hands: (
    <G>
      <Path d="M28 96 C 50 74 74 66 96 72 L 90 84 C 76 82 60 88 46 102 Z" fill={C.teal} />
      <Path d="M172 96 C 150 74 126 66 104 72 L 110 84 C 124 82 140 88 154 102 Z" fill={C.coral} />
      <Path d="M100 44 C 96 38 88 38 86 44 C 84 49 90 55 100 62 C 110 55 116 49 114 44 C 112 38 104 38 100 44 Z" fill={C.pink} />
      <Path d="M100 68 L 100 78" stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 6" />
    </G>
  ),
  briefcase: (
    <G>
      <Rect x="56" y="52" width="88" height="56" rx="10" fill={C.blue} />
      <Rect x="56" y="52" width="88" height="20" rx="10" fill={C.navy} />
      <Path d="M86 52 v-8 a8 8 0 0 1 8 -8 h12 a8 8 0 0 1 8 8 v8" stroke={C.navy} strokeWidth="5" fill="none" />
      <Rect x="92" y="72" width="16" height="10" rx="4" fill={C.amber} />
      <Circle cx="162" cy="36" r="10" fill={C.amber} />
    </G>
  ),
  stethoscope: (
    <G>
      <Path d="M70 34 v26 a26 26 0 0 0 52 0 v-26" stroke={C.teal} strokeWidth="6" fill="none" strokeLinecap="round" />
      <Circle cx="70" cy="30" r="5" fill={C.navy} />
      <Circle cx="122" cy="30" r="5" fill={C.navy} />
      <Path d="M96 86 v10 a18 18 0 0 0 36 0 v-8" stroke={C.teal} strokeWidth="6" fill="none" strokeLinecap="round" />
      <Circle cx="132" cy="80" r="10" fill={C.coral} />
      <Circle cx="132" cy="80" r="4.4" fill={C.cream} />
    </G>
  ),
  couscous: (
    <G>
      <Path d="M56 72 h88 a44 34 0 0 1 -88 0 z" fill={C.coral} />
      <Path d="M64 72 h72 a36 26 0 0 1 -72 0 z" fill={C.cream} />
      <Circle cx="84" cy="64" r="5" fill={C.amber} />
      <Circle cx="100" cy="60" r="5" fill={C.amber} />
      <Circle cx="116" cy="64" r="5" fill={C.amber} />
      <Circle cx="92" cy="70" r="5" fill={C.green} />
      <Circle cx="108" cy="70" r="5" fill={C.coralDeep} />
      <Path d="M88 44 C 88 36 94 36 94 28" stroke={C.faint} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <Path d="M106 46 C 106 38 112 38 112 30" stroke={C.faint} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </G>
  ),
};
