import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { aiSuggestions } from '../src/data/mock';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';
import { Icon } from '../src/components/Icon';
import { HeaderBar } from '../src/components/ui';

interface ChatBubble {
  fromMe: boolean;
  text: string;
  route?: string;
  routeLabel?: string;
}

export default function TounsyaAI() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      fromMe: false,
      text: 'Ahla! I’m Tounsya AI. Ask me anything — housing, rides to Tunis, events near you — and I’ll point you to the right corner of the app.',
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const ask = (q: string) => {
    const match = aiSuggestions.find((s) => s.q === q);
    const answer: ChatBubble = match
      ? { fromMe: false, text: match.a, route: match.route, routeLabel: match.routeLabel }
      : {
          fromMe: false,
          text: 'Good question! In this prototype I answer a few example questions — try one of the suggestions below, or browse Explore where everything lives.',
          route: '/(tabs)/explore',
          routeLabel: 'Open Explore',
        };
    setMessages((m) => [...m, { fromMe: true, text: q }]);
    setTimeout(() => {
      setMessages((m) => [...m, answer]);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
    }, 450);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
  };

  const send = () => {
    if (!input.trim()) return;
    ask(input.trim());
    setInput('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ flex: 1, paddingTop: insets.top + 8 }}>
        <View style={{ paddingHorizontal: spacing.xl }}>
          <HeaderBar
            title="Tounsya AI"
            right={
              <View style={styles.aiBadge}>
                <Icon name="sparkle" size={15} color={colors.teal} />
                <Text style={[type.caption, { color: colors.tealDeep, fontFamily: font.semibold }]}>Beta</Text>
              </View>
            }
          />
        </View>

        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, gap: spacing.md }}
        >
          {messages.map((m, i) => (
            <View key={i} style={[styles.bubble, m.fromMe ? styles.bubbleMe : styles.bubbleAi]}>
              <Text style={[type.body, m.fromMe && { color: colors.white }]}>{m.text}</Text>
              {m.route && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push(m.route as never)}
                  style={styles.routeChip}
                >
                  <Text style={[type.smallMedium, { color: colors.white }]}>{m.routeLabel}</Text>
                  <Icon name="arrowRight" size={14} color={colors.white} />
                </Pressable>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Suggestions */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flexGrow: 0, marginBottom: spacing.sm }}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: 8 }}
        >
          {aiSuggestions.map((s) => (
            <Pressable key={s.q} onPress={() => ask(s.q)} accessibilityRole="button" style={styles.suggestion}>
              <Text style={[type.smallMedium, { color: colors.blue }]} numberOfLines={1}>{s.q}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Input */}
        <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 14) }]}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask Tounsya AI…"
            placeholderTextColor={colors.faint}
            style={styles.input}
            onSubmitEditing={send}
            accessibilityLabel="Ask Tounsya AI"
          />
          <Pressable onPress={send} accessibilityRole="button" accessibilityLabel="Send" style={styles.sendBtn}>
            <Icon name="send" size={18} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.tealSoft,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
  },
  bubble: {
    maxWidth: '86%',
    borderRadius: 18,
    padding: spacing.lg,
  },
  bubbleAi: {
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
  routeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.teal,
    borderRadius: radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: spacing.md,
  },
  suggestion: {
    backgroundColor: colors.blueSoft,
    borderRadius: radius.pill,
    paddingVertical: 9,
    paddingHorizontal: 14,
    maxWidth: 260,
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
    height: 50,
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
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
