import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { conversations } from '../../src/data/mock';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Avatar, EmptyState, Screen } from '../../src/components/ui';
import { useT } from '../../src/state/AppState';

export default function Inbox() {
  const router = useRouter();
  const t = useT();
  const [query, setQuery] = useState('');

  const list = conversations.filter((c) =>
    query.trim() ? `${c.person.name} ${c.context.title}`.toLowerCase().includes(query.toLowerCase()) : true,
  );

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <Text style={[type.display, { marginBottom: spacing.lg }]}>{t.messages}</Text>
        <View style={styles.searchBox}>
          <Icon name="search" size={17} color={colors.faint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search conversations…"
            placeholderTextColor={colors.faint}
            style={styles.searchInput}
            accessibilityLabel="Search conversations"
          />
        </View>
      </View>

      {list.length === 0 ? (
        <EmptyState
          icon="message"
          title="No conversations found"
          body="Try a different name, or start a chat from any offer or request."
        />
      ) : (
        list.map((c) => (
          <Pressable
            key={c.id}
            accessibilityRole="button"
            onPress={() => router.push(`/chat/${c.id}`)}
            style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.sand }]}
          >
            <View>
              <Avatar initial={c.person.initial} color={c.person.color} size={50} verified={c.person.verified} />
              {c.online && <View style={styles.onlineDot} />}
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[type.bodyMedium, { flex: 1 }]} numberOfLines={1}>{c.person.name}</Text>
                <Text style={type.caption}>{c.time}</Text>
              </View>
              <Text style={[type.caption, { color: colors.blue, marginTop: 1 }]} numberOfLines={1}>
                {c.context.label} · {c.context.title}
              </Text>
              <Text
                style={[type.small, { marginTop: 2 }, c.unread > 0 && { fontFamily: font.semibold, color: colors.ink }]}
                numberOfLines={1}
              >
                {c.lastMessage}
              </Text>
            </View>
            {c.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{c.unread}</Text>
              </View>
            )}
          </Pressable>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.3,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: font.regular,
    fontSize: 14.5,
    color: colors.ink,
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 13,
    paddingHorizontal: spacing.xl,
  },
  onlineDot: {
    position: 'absolute',
    top: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.green,
    borderWidth: 2,
    borderColor: colors.cream,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    fontFamily: font.semibold,
    fontSize: 11.5,
    color: colors.white,
  },
});
