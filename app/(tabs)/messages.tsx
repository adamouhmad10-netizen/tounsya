import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { conversations } from '../../src/data/mock';
import { colors, font } from '../../src/theme/tokens';
import { useResponsive } from '../../src/theme/responsive';
import { Avatar, CircleButton } from '../../src/components/ui';
import { useT } from '../../src/state/AppState';

/**
 * Messages — built to the approved frame `01-inbox 1.svg` (390x844): serif
 * title with a compose circle button at y43, then conversation rows on a 78 px
 * pitch separated by hairlines. The frame has no search field.
 *
 * Row: avatar 50 with a green verified badge, name + preview, time top-right,
 * coral unread badge.
 */
const REF = { frame: 390, gutter: 20, titleTop: 43, titleToList: 58, rowHeight: 78 };

export default function Inbox() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { frameW, v } = useResponsive();
  const gutter = Math.round((frameW * REF.gutter) / REF.frame);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, v(REF.titleTop)),
          paddingHorizontal: gutter,
          paddingBottom: 88 + insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>{t.messages}</Text>
          <CircleButton icon="edit" label="New message" onPress={() => {}} />
        </View>

        <View style={{ marginTop: v(REF.titleToList) }}>
          {conversations.map((c, i) => (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              accessibilityLabel={`Chat with ${c.person.name}`}
              onPress={() => router.push(`/chat/${c.id}`)}
              style={({ pressed }) => [styles.row, i > 0 && styles.rowDivider, pressed && { backgroundColor: colors.sand }]}
            >
              <View>
                <Avatar initial={c.person.initial} color={c.person.color} size={50} />
                {c.person.verified && (
                  <View style={styles.verified}>
                    <View style={styles.verifiedInner} />
                  </View>
                )}
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={styles.rowTop}>
                  <Text style={styles.name} numberOfLines={1}>{c.person.name}</Text>
                  <Text style={styles.time}>{c.time}</Text>
                </View>
                <View style={styles.rowBottom}>
                  <Text
                    style={[styles.preview, c.unread > 0 && { color: colors.ink, fontFamily: font.medium }]}
                    numberOfLines={1}
                  >
                    {c.lastMessage}
                  </Text>
                  {c.unread > 0 && (
                    <View style={styles.unread}>
                      <Text style={styles.unreadText}>{c.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: font.serifBold,
    fontSize: 30,
    lineHeight: 38,
    color: colors.ink,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    height: REF.rowHeight,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
  },
  verified: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: colors.greenInk,
    borderWidth: 2,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.white,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  },
  time: {
    fontFamily: font.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.steel,
  },
  rowBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },
  preview: {
    flex: 1,
    minWidth: 0,
    fontFamily: font.regular,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.muted,
  },
  unread: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    fontFamily: font.semibold,
    fontSize: 11,
    color: colors.white,
  },
});
