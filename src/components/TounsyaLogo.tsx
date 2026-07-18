import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import { LOGO_VIEWBOX, LOGO_ASPECT, logoColors, logoGroups, type LogoGroupName } from './logoPaths';

const ALL_GROUPS: LogoGroupName[] = [
  'leftPerson', 'centerPerson', 'rightPerson', 'tunisiaMap', 'leftHand', 'rightHand',
];

/**
 * The Tounsya logo (three people, navy↔red handshake, Tunisia map), rebuilt as
 * layered vector groups traced from the approved tounsya.png. `groups` lets the
 * Welcome animation render hands on separate animated layers; omit it for the
 * full static mark.
 */
export function LogoLayer({
  width,
  groups = ALL_GROUPS,
  tint,
}: {
  width: number;
  groups?: LogoGroupName[];
  /** Optional single-color override (e.g. a highlight flash of the map). */
  tint?: string;
}) {
  return (
    <Svg width={width} height={width / LOGO_ASPECT} viewBox={LOGO_VIEWBOX}>
      {groups.map((name) => (
        <G key={name} id={name}>
          {logoGroups[name].map((p, i) => (
            <Path key={i} d={p.d} fill={tint ?? logoColors[p.color]} fillRule="evenodd" />
          ))}
        </G>
      ))}
    </Svg>
  );
}

/** Full static Tounsya mark. `size` is the width; height follows the logo aspect. */
export function TounsyaMark({ size = 120 }: { size?: number }) {
  return <LogoLayer width={size} />;
}
