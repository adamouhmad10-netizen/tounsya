import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { countComments, useApp } from '../../src/state/AppState';
import { colors, spacing, type } from '../../src/theme/tokens';
import type { CommunityComment } from '../../src/data/types';
import {
  CommentComposerBar,
  CommentThread,
  CommunityPostCard,
  postTypeMeta,
  responseCountLabel,
} from '../../src/components/community';
import { EmptyState, HeaderBar } from '../../src/components/ui';
import { Icon } from '../../src/components/Icon';

export default function CommunityPostDetail() {
  const { id, published } = useLocalSearchParams<{ id: string; published?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, communityPosts } = useApp();
  const [replyTo, setReplyTo] = useState<CommunityComment | null>(null);
  const [showPublished, setShowPublished] = useState(published === '1');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (!showPublished) return;
    const timer = setTimeout(() => setShowPublished(false), 2600);
    return () => clearTimeout(timer);
  }, [showPublished]);

  const post = communityPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.cream, paddingTop: insets.top + 8, paddingHorizontal: spacing.xl }}>
        <HeaderBar title={t.community} />
        <EmptyState
          icon="message"
          title="Post not found"
          body="It may have been deleted or hidden."
          actionLabel={t.community}
          onAction={() => router.replace('/community')}
        />
      </View>
    );
  }

  const isQuestion = post.type === 'question';
  const meta = postTypeMeta(t)[post.type];
  const commentCount = countComments(post.comments);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.cream }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingHorizontal: spacing.xl,
          paddingBottom: spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HeaderBar title={meta.label} />

        {showPublished && (
          <View style={styles.publishedBanner}>
            <Icon name="checkCircle" size={16} color={colors.white} />
            <Text style={{ ...type.smallMedium, color: colors.white }}>Published to the community</Text>
          </View>
        )}

        <CommunityPostCard post={post} />

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, marginBottom: spacing.md }}>
          <Text style={type.overline}>{responseCountLabel(t, isQuestion, commentCount)}</Text>
          {isQuestion && post.mine && commentCount > 0 && !post.bestAnswerId && (
            <Text style={[type.caption, { marginLeft: 10, color: colors.green, flexShrink: 1 }]}>
              You can mark the most helpful answer
            </Text>
          )}
        </View>

        <CommentThread post={post} onReply={setReplyTo} />
      </ScrollView>

      {/* Composer pinned above the keyboard / bottom of screen */}
      <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <CommentComposerBar
          post={post}
          replyTo={replyTo}
          onCancelReply={() => setReplyTo(null)}
          onSubmitted={() => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80)}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  publishedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.green,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: spacing.md,
  },
  composerWrap: {
    backgroundColor: colors.cream,
    borderTopWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.xl,
    paddingTop: 10,
  },
});
