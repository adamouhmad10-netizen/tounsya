import React from 'react';
import Svg, { Circle, Line, Path, Polygon, Polyline, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens';

export type IconName =
  | 'home' | 'compass' | 'plus' | 'message' | 'user' | 'users' | 'search' | 'sliders'
  | 'heart' | 'heartFilled' | 'arrowLeft' | 'arrowRight' | 'chevronRight' | 'chevronLeft' | 'chevronDown'
  | 'mapPin' | 'clock' | 'calendar' | 'check' | 'checkCircle' | 'shield' | 'shieldCheck'
  | 'phone' | 'send' | 'camera' | 'x' | 'share' | 'bookmark' | 'bookmarkFilled' | 'star'
  | 'briefcase' | 'gift' | 'plane' | 'bell' | 'globe' | 'lock' | 'eye' | 'alert' | 'flag'
  | 'mic' | 'sparkle' | 'edit' | 'trash' | 'logOut' | 'image' | 'moreHorizontal'
  | 'externalLink' | 'refresh' | 'whatsapp' | 'settings' | 'moon' | 'sun' | 'grid' | 'list'
  | 'helpCircle' | 'info' | 'filter' | 'navigation' | 'paperclip' | 'starOutline';

interface Props {
  name: IconName;
  size?: number;
  color?: string;
  /**
   * Stroke in *viewBox* units. Leave unset: the approved frames draw every icon
   * with a constant 2px stroke regardless of icon size, so the default scales
   * the 24-unit viewBox value to land on 2 device px.
   */
  strokeWidth?: number;
}

export function Icon({ name, size = 22, color = colors.ink, strokeWidth }: Props) {
  const sw = strokeWidth ?? (2 * 24) / size;
  const sp = { stroke: color, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' as const };
  const fp = { fill: color, stroke: 'none' as const };
  const inner = (() => {
    switch (name) {
      case 'home':
        return (<><Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" {...sp} /><Polyline points="9 22 9 12 15 12 15 22" {...sp} /></>);
      case 'compass':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88" {...sp} /></>);
      case 'plus':
        return (<><Line x1="12" y1="5" x2="12" y2="19" {...sp} /><Line x1="5" y1="12" x2="19" y2="12" {...sp} /></>);
      case 'message':
        return (<Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" {...sp} />);
      case 'user':
        return (<><Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" {...sp} /><Circle cx="12" cy="7" r="4" {...sp} /></>);
      case 'users':
        return (<><Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" {...sp} /><Circle cx="9" cy="7" r="4" {...sp} /><Path d="M23 21v-2a4 4 0 0 0-3-3.87" {...sp} /><Path d="M16 3.13a4 4 0 0 1 0 7.75" {...sp} /></>);
      case 'search':
        return (<><Circle cx="11" cy="11" r="8" {...sp} /><Line x1="21" y1="21" x2="16.65" y2="16.65" {...sp} /></>);
      case 'sliders':
        return (<><Line x1="4" y1="21" x2="4" y2="14" {...sp} /><Line x1="4" y1="10" x2="4" y2="3" {...sp} /><Line x1="12" y1="21" x2="12" y2="12" {...sp} /><Line x1="12" y1="8" x2="12" y2="3" {...sp} /><Line x1="20" y1="21" x2="20" y2="16" {...sp} /><Line x1="20" y1="12" x2="20" y2="3" {...sp} /><Line x1="1" y1="14" x2="7" y2="14" {...sp} /><Line x1="9" y1="8" x2="15" y2="8" {...sp} /><Line x1="17" y1="16" x2="23" y2="16" {...sp} /></>);
      case 'heart':
        return (<Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" {...sp} />);
      case 'heartFilled':
        return (<Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" {...fp} />);
      case 'arrowLeft':
        return (<><Line x1="19" y1="12" x2="5" y2="12" {...sp} /><Polyline points="12 19 5 12 12 5" {...sp} /></>);
      case 'arrowRight':
        return (<><Line x1="5" y1="12" x2="19" y2="12" {...sp} /><Polyline points="12 5 19 12 12 19" {...sp} /></>);
      case 'helpCircle':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" {...sp} /><Line x1="12" y1="17" x2="12.01" y2="17" {...sp} /></>);
      case 'info':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Line x1="12" y1="16" x2="12" y2="12" {...sp} /><Line x1="12" y1="8" x2="12.01" y2="8" {...sp} /></>);
      case 'chevronRight':
        return (<Polyline points="9 18 15 12 9 6" {...sp} />);
      case 'filter':
        // Funnel, as drawn in the approved Explore frame.
        return (<Polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" {...sp} />);
      case 'paperclip':
        return (<Path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" {...sp} />);
      case 'navigation':
        // Outlined paper-plane / navigation arrow — the Travelers shortcut icon,
        // traced from `01-home 1.svg` (hollow, 2px stroke, pointing up-right).
        return (<Polygon points="4 11 21 3.5 13 20 11 13 4 11" {...sp} />);
      case 'chevronLeft':
        return (<Polyline points="15 18 9 12 15 6" {...sp} />);
      case 'chevronDown':
        return (<Polyline points="6 9 12 15 18 9" {...sp} />);
      case 'mapPin':
        return (<><Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" {...sp} /><Circle cx="12" cy="10" r="3" {...sp} /></>);
      case 'clock':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Polyline points="12 6 12 12 16 14" {...sp} /></>);
      case 'calendar':
        return (<><Rect x="3" y="4" width="18" height="18" rx="2" {...sp} /><Line x1="16" y1="2" x2="16" y2="6" {...sp} /><Line x1="8" y1="2" x2="8" y2="6" {...sp} /><Line x1="3" y1="10" x2="21" y2="10" {...sp} /></>);
      case 'check':
        return (<Polyline points="20 6 9 17 4 12" {...sp} />);
      case 'checkCircle':
        return (<><Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" {...sp} /><Polyline points="22 4 12 14.01 9 11.01" {...sp} /></>);
      case 'shield':
        return (<Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...sp} />);
      case 'shieldCheck':
        return (<><Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...sp} /><Polyline points="9 11.5 11 13.5 15 9.5" {...sp} /></>);
      case 'phone':
        return (<Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" {...sp} />);
      case 'send':
        return (<><Line x1="22" y1="2" x2="11" y2="13" {...sp} /><Polygon points="22 2 15 22 11 13 2 9 22 2" {...sp} /></>);
      case 'camera':
        return (<><Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" {...sp} /><Circle cx="12" cy="13" r="4" {...sp} /></>);
      case 'x':
        return (<><Line x1="18" y1="6" x2="6" y2="18" {...sp} /><Line x1="6" y1="6" x2="18" y2="18" {...sp} /></>);
      case 'share':
        return (<><Circle cx="18" cy="5" r="3" {...sp} /><Circle cx="6" cy="12" r="3" {...sp} /><Circle cx="18" cy="19" r="3" {...sp} /><Line x1="8.59" y1="13.51" x2="15.42" y2="17.49" {...sp} /><Line x1="15.41" y1="6.51" x2="8.59" y2="10.49" {...sp} /></>);
      case 'bookmark':
        return (<Path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" {...sp} />);
      case 'bookmarkFilled':
        return (<Path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" {...fp} />);
      case 'star':
        return (<Polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" {...fp} />);
      case 'starOutline':
        // Reviews icon — stroked 5-point star, traced from `01-profile 1.svg`.
        return (<Polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" {...sp} />);
      case 'briefcase':
        return (<><Rect x="2" y="7" width="20" height="14" rx="2" {...sp} /><Path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" {...sp} /></>);
      case 'gift':
        return (<><Polyline points="20 12 20 22 4 22 4 12" {...sp} /><Rect x="2" y="7" width="20" height="5" {...sp} /><Line x1="12" y1="22" x2="12" y2="7" {...sp} /><Path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" {...sp} /><Path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" {...sp} /></>);
      case 'plane':
        return (<Path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" {...sp} />);
      case 'bell':
        return (<><Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" {...sp} /><Path d="M13.73 21a2 2 0 0 1-3.46 0" {...sp} /></>);
      case 'globe':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Line x1="2" y1="12" x2="22" y2="12" {...sp} /><Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" {...sp} /></>);
      case 'lock':
        return (<><Rect x="3" y="11" width="18" height="11" rx="2" {...sp} /><Path d="M7 11V7a5 5 0 0 1 10 0v4" {...sp} /></>);
      case 'eye':
        return (<><Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" {...sp} /><Circle cx="12" cy="12" r="3" {...sp} /></>);
      case 'alert':
        return (<><Circle cx="12" cy="12" r="10" {...sp} /><Line x1="12" y1="8" x2="12" y2="12" {...sp} /><Line x1="12" y1="16" x2="12.01" y2="16" {...sp} /></>);
      case 'flag':
        return (<><Path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" {...sp} /><Line x1="4" y1="22" x2="4" y2="15" {...sp} /></>);
      case 'mic':
        return (<><Path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" {...sp} /><Path d="M19 10v2a7 7 0 0 1-14 0v-2" {...sp} /><Line x1="12" y1="19" x2="12" y2="22" {...sp} /><Line x1="8" y1="22" x2="16" y2="22" {...sp} /></>);
      case 'sparkle':
        // Traced from the Ask-Tounsya-AI glyph in `01-home 1.svg`.
        return (<Path d="M12 2.5 14.4 9.8 22 11.3 14.4 12.8 12 20.1 9.6 12.8 2 11.3 9.6 9.8 12 2.5Z" {...sp} />);
      case 'edit':
        return (<><Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" {...sp} /><Path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" {...sp} /></>);
      case 'trash':
        return (<><Polyline points="3 6 5 6 21 6" {...sp} /><Path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" {...sp} /></>);
      case 'logOut':
        return (<><Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" {...sp} /><Polyline points="16 17 21 12 16 7" {...sp} /><Line x1="21" y1="12" x2="9" y2="12" {...sp} /></>);
      case 'image':
        return (<><Rect x="3" y="3" width="18" height="18" rx="2" {...sp} /><Circle cx="8.5" cy="8.5" r="1.5" {...sp} /><Polyline points="21 15 16 10 5 21" {...sp} /></>);
      case 'moreHorizontal':
        return (<><Circle cx="12" cy="12" r="1" {...fp} /><Circle cx="19" cy="12" r="1" {...fp} /><Circle cx="5" cy="12" r="1" {...fp} /></>);
      case 'externalLink':
        return (<><Path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" {...sp} /><Polyline points="15 3 21 3 21 9" {...sp} /><Line x1="10" y1="14" x2="21" y2="3" {...sp} /></>);
      case 'refresh':
        return (<><Polyline points="23 4 23 10 17 10" {...sp} /><Path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" {...sp} /></>);
      case 'whatsapp':
        return (<><Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" {...sp} /><Path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5-2-1-1 .5c-.8-.5-1.5-1.2-2-2l.5-1-1-2z" {...fp} /></>);
      case 'settings':
        return (<><Circle cx="12" cy="12" r="3" {...sp} /><Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" {...sp} /></>);
      case 'moon':
        return (<Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" {...sp} />);
      case 'sun':
        return (<><Circle cx="12" cy="12" r="5" {...sp} /><Line x1="12" y1="1" x2="12" y2="3" {...sp} /><Line x1="12" y1="21" x2="12" y2="23" {...sp} /><Line x1="4.22" y1="4.22" x2="5.64" y2="5.64" {...sp} /><Line x1="18.36" y1="18.36" x2="19.78" y2="19.78" {...sp} /><Line x1="1" y1="12" x2="3" y2="12" {...sp} /><Line x1="21" y1="12" x2="23" y2="12" {...sp} /><Line x1="4.22" y1="19.78" x2="5.64" y2="18.36" {...sp} /><Line x1="18.36" y1="5.64" x2="19.78" y2="4.22" {...sp} /></>);
      case 'grid':
        return (<><Rect x="3" y="3" width="7" height="7" rx="1.5" {...sp} /><Rect x="14" y="3" width="7" height="7" rx="1.5" {...sp} /><Rect x="14" y="14" width="7" height="7" rx="1.5" {...sp} /><Rect x="3" y="14" width="7" height="7" rx="1.5" {...sp} /></>);
      case 'list':
        return (<><Line x1="8" y1="6" x2="21" y2="6" {...sp} /><Line x1="8" y1="12" x2="21" y2="12" {...sp} /><Line x1="8" y1="18" x2="21" y2="18" {...sp} /><Line x1="3" y1="6" x2="3.01" y2="6" {...sp} /><Line x1="3" y1="12" x2="3.01" y2="12" {...sp} /><Line x1="3" y1="18" x2="3.01" y2="18" {...sp} /></>);
    }
  })();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {inner}
    </Svg>
  );
}
