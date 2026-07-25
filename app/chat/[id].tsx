import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { conversations } from '../../src/data/mock';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import { Icon } from '../../src/components/Icon';
import { Illustration } from '../../src/components/Illustration';
import { Avatar, CircleButton, EmptyState, HeaderBar, Screen } from '../../src/components/ui';
import { BottomNavigation } from '../../src/components/BottomNavigation';
import type { Message } from '../../src/data/types';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const conversation = conversations.find((c) => c.id === id || c.person.id === id) ?? conversations[0];
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  if (!conversation) {
    return (
      <Screen>
        <HeaderBar />
        <EmptyState title="Conversation not found" actionLabel="Back to messages" onAction={() => router.replace('/(tabs)/messages')} />
      </Screen>
    );
  }

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { id: `new-${Date.now()}`, fromMe: true, text: input.trim(), time: 'now' }]);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
  };

  return (
    <View style={styles.screen}>
      <View style={{ paddingTop: insets.top + 8 }}>
        {/* Header */}
        <View style={styles.header}>
          <CircleButton icon="arrowLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/messages'))} />
          <Avatar initial={conversation.person.initial} color={conversation.person.color} size={40} verified={conversation.person.verified} />
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium} numberOfLines={1}>{conversation.person.name}</Text>
            <Text style={[type.caption, { color: colors.muted }]} numberOfLines={1}>
              {conversation.context.label}
            </Text>
          </View>
          <CircleButton icon="phone" label="Call" bg={colors.sand} />
        </View>

        {/* Context card */}
        <View style={styles.contextCard}>
          <View style={{ width: 46, height: 46, borderRadius: 12, overflow: 'hidden', backgroundColor: conversation.context.tint }}>
            <Illustration name={conversation.context.illustration} width={46} height={46} background={conversation.context.tint} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={type.smallMedium} numberOfLines={1}>{conversation.context.title}</Text>
            <Text style={type.caption} numberOfLines={1}>{conversation.context.subtitle}</Text>
          </View>
          <Text style={{ fontFamily: font.medium, fontSize: 13, color: colors.blue }}>View</Text>
        </View>
      </View>

      {/* Messages + composer share the keyboard-avoiding region so the composer
          lifts above the keyboard while the header and bottom nav stay put. */}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.sm }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((m) => (
            <View key={m.id} style={[styles.bubble, m.fromMe ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={[type.body, m.fromMe && { color: colors.white }]}>{m.text}</Text>
            </View>
          ))}
          <Text style={styles.dayStamp}>Today · {messages[messages.length - 1]?.time ?? '15:10'}</Text>
        </ScrollView>

        {/* Composer */}
        <View style={styles.inputRow}>
          <CircleButton icon="paperclip" label="Attach" bg={colors.sand} />
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Write a message…"
            placeholderTextColor={colors.faint}
            style={styles.input}
            onSubmitEditing={send}
            accessibilityLabel="Message"
          />
          <Pressable onPress={send} accessibilityRole="button" accessibilityLabel="Send message" style={styles.sendBtn}>
            <Icon name="send" size={17} color={colors.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* Main bottom navigation with Messages active. */}
      <BottomNavigation activeTab="messages" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
  },
  contextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.xl,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: colors.line,
    padding: spacing.md,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  bubbleThem: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    alignSelf: 'flex-start',
    borderTopLeftRadius: 6,
  },
  bubbleMe: {
    backgroundColor: colors.navy,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  dayStamp: {
    fontFamily: font.regular,
    fontSize: 12.5,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
  },
  whatsappRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    backgroundColor: colors.cream,
    // Lift the whole composer row clear of the raised centre + button: the
    // button overhangs the nav top by ~18px, plus a 14px gap above it.
    marginBottom: 32,
  },
  input: {
    flex: 1,
    // Without this the web <input> keeps its intrinsic width and pushes the
    // send button off the right edge on narrow phones.
    minWidth: 0,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.3,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    fontFamily: font.regular,
    fontSize: 14.5,
    color: colors.ink,
  },
  sendBtn: {
    width: 48,
    height: 48,
    flexShrink: 0,
    borderRadius: 24,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
