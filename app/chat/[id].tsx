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
import type { Message } from '../../src/data/types';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const conversation = conversations.find((c) => c.id === id) ?? conversations[0];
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
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ flex: 1, paddingTop: insets.top + 8 }}>
        {/* Header */}
        <View style={styles.header}>
          <CircleButton icon="arrowLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/messages'))} />
          <Avatar initial={conversation.person.initial} color={conversation.person.color} size={40} verified={conversation.person.verified} />
          <View style={{ flex: 1 }}>
            <Text style={type.bodyMedium} numberOfLines={1}>{conversation.person.name}</Text>
            <Text style={[type.caption, { color: conversation.online ? colors.green : colors.faint }]}>
              {conversation.online ? '● Online now' : 'Offline'}
            </Text>
          </View>
          <CircleButton icon="phone" label="Call" bg={colors.sand} />
        </View>

        {/* Context card */}
        <View style={styles.contextCard}>
          <View style={{ width: 46, height: 46, borderRadius: 12, overflow: 'hidden', backgroundColor: conversation.context.tint }}>
            <Illustration name={conversation.context.illustration} width={46} height={46} background={conversation.context.tint} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[type.caption, { color: colors.blue }]}>{conversation.context.label}</Text>
            <Text style={type.smallMedium} numberOfLines={1}>{conversation.context.title}</Text>
            <Text style={type.caption} numberOfLines={1}>{conversation.context.subtitle}</Text>
          </View>
          <Icon name="chevronRight" size={16} color={colors.faint} />
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.sm }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((m) => (
            <View key={m.id} style={[styles.bubble, m.fromMe ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={[type.body, m.fromMe && { color: colors.white }]}>{m.text}</Text>
              <Text style={[type.caption, { marginTop: 3, alignSelf: 'flex-end' }, m.fromMe && { color: 'rgba(255,255,255,0.7)' }]}>
                {m.time}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* WhatsApp handoff */}
        <Pressable accessibilityRole="button" style={styles.whatsappRow}>
          <Icon name="whatsapp" size={15} color={colors.green} />
          <Text style={[type.caption, { color: colors.green, fontFamily: font.semibold }]}>Continue on WhatsApp</Text>
        </Pressable>

        {/* Input */}
        <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 14) }]}>
          <CircleButton icon="plus" label="Attach" bg={colors.sand} />
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Message…"
            placeholderTextColor={colors.faint}
            style={styles.input}
            onSubmitEditing={send}
            accessibilityLabel="Message"
          />
          <Pressable onPress={send} accessibilityRole="button" accessibilityLabel="Send message" style={styles.sendBtn}>
            <Icon name="send" size={17} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: colors.blue,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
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
  },
  input: {
    flex: 1,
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
    borderRadius: 24,
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
