import React, { useMemo, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cities } from '../data/mock';
import { colors, font, radius, spacing } from '../theme/tokens';
import { useResponsive } from '../theme/responsive';
import { Icon } from './Icon';

/**
 * Choose a city — built to the approved frame `08-Choose a City`.
 *
 * Per the responsive brief the screen behind stays put and only the city list
 * scrolls: the title, the search field and the Continue button are pinned, and
 * tapping the scrim closes the sheet.
 *
 * Frame metrics (388x842): sheet top 332, handle 48x5, title at y366,
 * search 337x47 r23.5, rows 345x47 r15.5 on a 58 px pitch, Continue 382x56 r28.
 */
const REF = {
  frameWidth: 388,
  sheetTop: 332,
  rowHeight: 47,
  rowGap: 11,
  searchHeight: 47,
  buttonHeight: 56,
};

const SHEET_BG = colors.cream;
const FIELD_BORDER = colors.borderSoft;
const SELECTED_BORDER = colors.tealSelected;
const CONFIRM_BG = colors.tealAction;
const HANDLE = colors.handle;

export function CitySheet({
  visible,
  onClose,
  onConfirm,
  initialCity = 'Paris',
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: (city: string) => void;
  initialCity?: string;
}) {
  const slide = React.useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(visible);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(initialCity);
  const insets = useSafeAreaInsets();
  const { height: winH } = useWindowDimensions();
  const { frameW } = useResponsive();

  React.useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(slide, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    } else {
      Animated.timing(slide, { toValue: 0, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() =>
        setMounted(false),
      );
    }
  }, [visible, slide]);

  const scale = frameW / REF.frameWidth;
  const gutter = Math.round(17 * scale);
  const searchGutter = Math.round(25 * scale);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter((c) => `${c.name} ${c.country}`.toLowerCase().includes(q));
  }, [query]);

  if (!mounted) return null;

  // The sheet keeps the frame's proportion of the screen, but never grows past
  // the viewport or shrinks below room for the search field and two rows.
  const maxSheetHeight = Math.min(
    winH - Math.max(insets.top, 24),
    Math.max(winH * ((842 - REF.sheetTop) / 842), 320),
  );

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(16,26,38,0.5)', opacity: slide }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close city picker" />
      </Animated.View>

      <View style={{ flex: 1, justifyContent: 'flex-end' }} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.sheet,
            {
              maxHeight: maxSheetHeight,
              paddingBottom: Math.max(insets.bottom, 12),
              transform: [{ translateY: slide.interpolate({ inputRange: [0, 1], outputRange: [520, 0] }) }],
            },
          ]}
        >
          <View style={styles.handle} />

          <Text style={[styles.title, { marginHorizontal: searchGutter }]}>Choose a city</Text>

          <View style={[styles.search, { marginHorizontal: searchGutter }]}>
            <Icon name="search" size={17} color={colors.faint} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search a city or country"
              placeholderTextColor={colors.faint}
              style={styles.searchInput}
              accessibilityLabel="Search a city or country"
              returnKeyType="search"
            />
          </View>

          {/* The only scrolling region in the sheet. */}
          <ScrollView
            style={styles.list}
            contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: 4, gap: REF.rowGap }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {results.map((c) => {
              const isSelected = selected === c.name;
              return (
                <Pressable
                  key={`${c.name}-${c.country}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setSelected(c.name)}
                  style={({ pressed }) => [
                    styles.row,
                    isSelected && styles.rowSelected,
                    pressed && { backgroundColor: colors.sand },
                  ]}
                >
                  <Icon name="mapPin" size={17} color={isSelected ? SELECTED_BORDER : colors.faint} />
                  <Text style={styles.rowLabel} numberOfLines={1}>
                    {c.name}, {c.country}
                  </Text>
                  {isSelected && <Icon name="check" size={18} color={SELECTED_BORDER} strokeWidth={2.4} />}
                </Pressable>
              );
            })}
            {results.length === 0 && <Text style={styles.empty}>No city matches “{query.trim()}”.</Text>}
          </ScrollView>

          <Pressable
            accessibilityRole="button"
            onPress={() => onConfirm(selected)}
            style={({ pressed }) => [styles.confirm, { marginHorizontal: Math.round(3 * scale) }, pressed && { opacity: 0.92 }]}
          >
            <Text style={styles.confirmLabel}>Continue</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: SHEET_BG,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 11,
    width: '100%',
    alignSelf: 'center',
    maxWidth: 430,
  },
  handle: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: HANDLE,
    alignSelf: 'center',
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 23,
    lineHeight: 29,
    color: colors.ink,
    marginTop: 18,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: REF.searchHeight,
    marginTop: 7,
    paddingHorizontal: 18,
    borderRadius: REF.searchHeight / 2,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: FIELD_BORDER,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    fontFamily: font.regular,
    fontSize: 15,
    color: colors.ink,
  },
  list: {
    flexGrow: 0,
    flexShrink: 1,
    marginTop: REF.rowGap + 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: REF.rowHeight,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: FIELD_BORDER,
  },
  rowSelected: {
    borderColor: SELECTED_BORDER,
    borderWidth: 1.6,
  },
  rowLabel: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 15,
    color: colors.ink,
  },
  empty: {
    fontFamily: font.regular,
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
  confirm: {
    height: REF.buttonHeight,
    borderRadius: REF.buttonHeight / 2,
    backgroundColor: CONFIRM_BG,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: REF.rowGap + 10,
  },
  confirmLabel: {
    fontFamily: font.semibold,
    fontSize: 16,
    color: colors.white,
  },
});
