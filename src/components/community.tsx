import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, font, radius, shadow, spacing, type } from '../theme/tokens';
import type { CommunityComment, CommunityPost, CommunityPostType } from '../data/types';
import { countComments, useApp } from '../state/AppState';
import type { Strings } from '../i18n/strings';
import { Icon, type IconName } from './Icon';
import { Illustration } from './Illustration';
import { Avatar, BottomSheet, Button } from './ui';

// ---------------------------------------------------------------------------
// Post-type metadata (icon + color + copy). Types are always distinguished by
// icon and text, never by color alone.
// ---------------------------------------------------------------------------

export interface PostTypeMeta {
  icon: IconName;
  label: string;
  hint: string;
  placeholder: string;
  bg: string;
  fg: string;
}

export function postTypeMeta(t: Strings): Record<CommunityPostType, PostTypeMeta> {
  return {
    moment: {
      icon: 'camera', label: t.typeMoment, hint: t.typeMomentHint,
      placeholder: 'Share a moment from your day…',
      bg: colors.tealSoft, fg: colors.tealDeep,
    },
    question: {
      icon: 'helpCircle', label: t.typeQuestion, hint: t.typeQuestionHint,
      placeholder: 'What would you like to ask the community?',
      bg: colors.blueSoft, fg: colors.blue,
    },
    info: {
      icon: 'info', label: t.typeInfo, hint: t.typeInfoHint,
      placeholder: 'Share useful information with the community…',
      bg: colors.amberSoft, fg: '#8F6400',
    },
    recommendation: {
      icon: 'star', label: t.typeReco, hint: t.typeRecoHint,
      placeholder: 'What would you like to recommend?',
      bg: colors.pinkSoft, fg: colors.pink,
    },
    general: {
      icon: 'edit', label: t.typeGeneral, hint: t.typeGeneralHint,
      placeholder: 'What would you like to share?',
      bg: colors.sand, fg: colors.ink,
    },
  };
}

/** "3 answers" / "1 comment" — pluralized count label for a post's responses. */
export function responseCountLabel(t: Strings, isQuestion: boolean, n: number): string {
  const word = isQuestion ? (n === 1 ? t.answer1 : t.answers) : (n === 1 ? t.comment1 : t.comments);
  return `${n} ${word}`;
}

export type CommunityFilter = 'all' | CommunityPostType;

export const communityFilters: { id: CommunityFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'question', label: 'Questions' },
  { id: 'info', label: 'Information' },
  { id: 'moment', label: 'Moments' },
  { id: 'recommendation', label: 'Recommendations' },
];

export function PostTypeBadge({ postType, small }: { postType: CommunityPostType; small?: boolean }) {
  const { t } = useApp();
  const m = postTypeMeta(t)[postType];
  return (
    <View style={[styles.typeBadge, { backgroundColor: m.bg }, small && { paddingVertical: 3, paddingHorizontal: 8 }]}>
      <Icon name={m.icon} size={small ? 11 : 13} color={m.fg} />
      <Text style={{ fontFamily: font.semibold, fontSize: small ? 10.5 : 11.5, color: m.fg, letterSpacing: 0.3 }}>
        {m.label}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Confirm sheet (Alert.alert is a no-op on web, so confirmations use this)
// ---------------------------------------------------------------------------

export function ConfirmSheet({
  visible,
  onClose,
  title,
  body,
  confirmLabel,
  onConfirm,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  const { t } = useApp();
  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <Text style={[type.body, { marginBottom: spacing.xl }]}>{body}</Text>
      <Button label={confirmLabel} variant="coral" onPress={() => { onClose(); onConfirm(); }} />
      <Button label={t.cancel} variant="secondary" onPress={onClose} style={{ marginTop: spacing.md }} />
    </BottomSheet>
  );
}

// ---------------------------------------------------------------------------
// Community post card
// ---------------------------------------------------------------------------

export function CommunityPostCard({
  post,
  preview,
  onOpenComments,
}: {
  post: CommunityPost;
  /** Compact mode for feeds: clamps text, taps navigate to the detail screen. */
  preview?: boolean;
  /** When provided, the comment action opens the quick sheet instead of navigating. */
  onOpenComments?: (post: CommunityPost) => void;
}) {
  const router = useRouter();
  const {
    t, likedPostIds, toggleLikePost, deleteCommunityPost, hideCommunityPost, blockCommunityUser,
  } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmBlock, setConfirmBlock] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (noticeTimer.current) clearTimeout(noticeTimer.current); }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 1800);
  };

  const liked = likedPostIds.includes(post.id);
  const likeCount = post.likes + (liked ? 1 : 0);
  const commentCount = countComments(post.comments);
  const isQuestion = post.type === 'question';
  const openDetail = () => router.push(`/community/${post.id}`);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <Avatar initial={post.person.initial} color={post.person.color} size={38} verified={post.person.verified} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={type.bodyMedium} numberOfLines={1}>{post.person.name}</Text>
          <Text style={type.caption} numberOfLines={1}>{post.location} · {post.timeAgo}</Text>
        </View>
        <Pressable
          onPress={() => setMenuOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="More options"
          hitSlop={10}
          style={styles.moreBtn}
        >
          <Icon name="moreHorizontal" size={18} color={colors.faint} />
        </Pressable>
      </View>

      {/* Body */}
      <Pressable
        onPress={openDetail}
        accessibilityRole="button"
        accessibilityLabel={`Open post by ${post.person.name}`}
        style={({ pressed }) => [{ paddingHorizontal: spacing.lg }, pressed && { opacity: 0.92 }]}
      >
        <PostTypeBadge postType={post.type} small />
        <Text style={[type.body, { marginTop: 8 }]} numberOfLines={preview ? 4 : undefined}>
          {post.text}
        </Text>
      </Pressable>

      {post.illustration ? (
        <Pressable onPress={openDetail} accessibilityRole="button" accessibilityLabel="Open post media">
          <View style={styles.media}>
            <Illustration
              name={post.illustration}
              width="100%"
              height={preview ? 128 : 168}
              background={post.tint ?? colors.sand}
            />
          </View>
        </Pressable>
      ) : null}

      {/* Actions */}
      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => toggleLikePost(post.id)}
          accessibilityRole="button"
          accessibilityLabel={liked ? 'Unlike' : 'Like'}
          style={styles.action}
        >
          <Icon name={liked ? 'heartFilled' : 'heart'} size={18} color={liked ? colors.coral : colors.muted} />
          <Text style={[type.smallMedium, liked && { color: colors.coral }]}>{likeCount}</Text>
        </Pressable>
        <Pressable
          onPress={() => (onOpenComments ? onOpenComments(post) : openDetail())}
          accessibilityRole="button"
          accessibilityLabel={isQuestion ? t.answer : t.comment}
          style={styles.action}
        >
          <Icon name={isQuestion ? 'helpCircle' : 'message'} size={18} color={colors.muted} />
          <Text style={type.smallMedium}>{responseCountLabel(t, isQuestion, commentCount)}</Text>
        </Pressable>
        <Pressable
          onPress={() => flash('Link copied ✓')}
          accessibilityRole="button"
          accessibilityLabel={t.share}
          style={styles.action}
        >
          <Icon name="share" size={17} color={colors.muted} />
        </Pressable>
        <View style={{ flex: 1 }} />
        {post.bestAnswerId ? (
          <View style={styles.bestPill}>
            <Icon name="checkCircle" size={12} color={colors.green} />
            <Text style={{ fontFamily: font.semibold, fontSize: 10.5, color: colors.green }}>{t.bestAnswer}</Text>
          </View>
        ) : null}
      </View>

      {notice ? (
        <View style={styles.notice} pointerEvents="none">
          <Text style={{ fontFamily: font.medium, fontSize: 12.5, color: colors.white }}>{notice}</Text>
        </View>
      ) : null}

      {/* More menu */}
      <BottomSheet visible={menuOpen} onClose={() => setMenuOpen(false)}>
        {post.mine ? (
          <>
            <MenuRow icon="edit" label={t.edit} onPress={() => { setMenuOpen(false); router.push(`/create/post?edit=${post.id}`); }} />
            <MenuRow icon="trash" label={t.delete} danger onPress={() => { setMenuOpen(false); setTimeout(() => setConfirmDelete(true), 260); }} />
          </>
        ) : (
          <>
            <MenuRow icon="eye" label={t.hide} onPress={() => { setMenuOpen(false); hideCommunityPost(post.id); }} />
            <MenuRow icon="flag" label={t.report} onPress={() => { setMenuOpen(false); flash('Reported — our team will review'); }} />
            <MenuRow icon="alert" label={`${t.blockUser} ${post.person.name}`} danger onPress={() => { setMenuOpen(false); setTimeout(() => setConfirmBlock(true), 260); }} />
          </>
        )}
      </BottomSheet>

      <ConfirmSheet
        visible={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Delete this post?"
        body="The post and all its comments will be removed. This cannot be undone."
        confirmLabel={t.delete}
        onConfirm={() => deleteCommunityPost(post.id)}
      />
      <ConfirmSheet
        visible={confirmBlock}
        onClose={() => setConfirmBlock(false)}
        title={`Block ${post.person.name}?`}
        body="You won’t see their posts or comments in your community feed anymore."
        confirmLabel={t.blockUser}
        onConfirm={() => blockCommunityUser(post.person.id)}
      />
    </View>
  );
}

function MenuRow({
  icon,
  label,
  onPress,
  danger,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.menuRow, pressed && { backgroundColor: colors.sand }]}
    >
      <View style={[styles.menuIcon, danger && { backgroundColor: colors.coralSoft }]}>
        <Icon name={icon} size={17} color={danger ? colors.danger : colors.blue} />
      </View>
      <Text style={[type.bodyMedium, danger && { color: colors.danger }]}>{label}</Text>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Comment thread (shared by the detail screen and the quick sheet)
// ---------------------------------------------------------------------------

export function CommentThread({
  post,
  onReply,
}: {
  post: CommunityPost;
  onReply: (c: CommunityComment) => void;
}) {
  const { t } = useApp();
  const isQuestion = post.type === 'question';
  // Best answer floats to the top of the list.
  const ordered = post.bestAnswerId
    ? [...post.comments].sort((a, b) => (a.id === post.bestAnswerId ? -1 : b.id === post.bestAnswerId ? 1 : 0))
    : post.comments;

  if (post.comments.length === 0) {
    return (
      <View style={{ alignItems: 'center', paddingVertical: spacing.xxl }}>
        <Icon name={isQuestion ? 'helpCircle' : 'message'} size={26} color={colors.faint} />
        <Text style={[type.small, { marginTop: 8, textAlign: 'center' }]}>
          {isQuestion ? 'No answers yet — be the first to help.' : 'No comments yet — say something nice.'}
        </Text>
      </View>
    );
  }

  return (
    <View>
      {ordered.map((c) => (
        <CommentItem key={c.id} post={post} comment={c} onReply={onReply} depth={0} t={t} />
      ))}
    </View>
  );
}

function CommentItem({
  post,
  comment,
  onReply,
  depth,
  t,
}: {
  post: CommunityPost;
  comment: CommunityComment;
  onReply: (c: CommunityComment) => void;
  depth: number;
  t: Strings;
}) {
  const {
    likedCommentIds, toggleLikeComment, deleteComment, markBestAnswer,
  } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [reported, setReported] = useState(false);

  const liked = likedCommentIds.includes(comment.id);
  const likeCount = comment.likes + (liked ? 1 : 0);
  const isBest = post.bestAnswerId === comment.id;
  // Only the question author marks a best answer, on top-level answers only.
  const canMarkBest = post.type === 'question' && post.mine && depth === 0;

  return (
    <View style={[{ marginBottom: spacing.md }, depth > 0 && styles.replyIndent]}>
      <View style={[styles.commentBubble, isBest && styles.bestBubble]}>
        {isBest && (
          <View style={styles.bestTag}>
            <Icon name="checkCircle" size={13} color={colors.white} />
            <Text style={{ fontFamily: font.semibold, fontSize: 11, color: colors.white }}>{t.bestAnswer}</Text>
          </View>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Avatar initial={comment.person.initial} color={comment.person.color} size={28} verified={comment.person.verified} />
          <Text style={[type.smallMedium, { color: colors.ink, flexShrink: 1 }]} numberOfLines={1}>
            {comment.person.name}
          </Text>
          <Text style={type.caption}>· {comment.timeAgo}</Text>
        </View>
        <Text style={[type.body, { fontSize: 14, lineHeight: 21, marginTop: 6 }]}>{comment.text}</Text>
        <View style={styles.commentActions}>
          <Pressable
            onPress={() => toggleLikeComment(comment.id)}
            accessibilityRole="button"
            accessibilityLabel={liked ? 'Unlike comment' : 'Like comment'}
            hitSlop={8}
            style={styles.commentAction}
          >
            <Icon name={liked ? 'heartFilled' : 'heart'} size={14} color={liked ? colors.coral : colors.faint} />
            <Text style={[type.caption, liked && { color: colors.coral }]}>{likeCount}</Text>
          </Pressable>
          <Pressable onPress={() => onReply(comment)} accessibilityRole="button" hitSlop={8} style={styles.commentAction}>
            <Text style={[type.caption, { color: colors.blue, fontFamily: font.semibold }]}>{t.reply}</Text>
          </Pressable>
          {canMarkBest && (
            <Pressable onPress={() => markBestAnswer(post.id, comment.id)} accessibilityRole="button" hitSlop={8} style={styles.commentAction}>
              <Icon name="checkCircle" size={14} color={isBest ? colors.green : colors.faint} />
              <Text style={[type.caption, { color: isBest ? colors.green : colors.muted, fontFamily: font.semibold }]}>
                {isBest ? t.bestAnswer : t.markBestAnswer}
              </Text>
            </Pressable>
          )}
          <View style={{ flex: 1 }} />
          {comment.mine ? (
            <Pressable onPress={() => setConfirmDelete(true)} accessibilityRole="button" accessibilityLabel="Delete comment" hitSlop={8}>
              <Icon name="trash" size={14} color={colors.faint} />
            </Pressable>
          ) : (
            <Pressable onPress={() => setReported(true)} accessibilityRole="button" accessibilityLabel="Report comment" hitSlop={8}>
              {reported
                ? <Text style={[type.caption, { color: colors.green }]}>Reported ✓</Text>
                : <Icon name="flag" size={14} color={colors.faint} />}
            </Pressable>
          )}
        </View>
      </View>

      {comment.replies.map((r) => (
        <CommentItem key={r.id} post={post} comment={r} onReply={onReply} depth={depth + 1} t={t} />
      ))}

      <ConfirmSheet
        visible={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Delete this comment?"
        body="Your comment will be removed from the discussion."
        confirmLabel={t.delete}
        onConfirm={() => deleteComment(post.id, comment.id)}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Comment composer bar (fixed above the keyboard)
// ---------------------------------------------------------------------------

export function CommentComposerBar({
  post,
  replyTo,
  onCancelReply,
  onSubmitted,
}: {
  post: CommunityPost;
  replyTo: CommunityComment | null;
  onCancelReply: () => void;
  onSubmitted?: () => void;
}) {
  const { t, mePerson, addComment } = useApp();
  const [text, setText] = useState('');
  const isQuestion = post.type === 'question';

  const submit = () => {
    const clean = text.trim();
    if (!clean) return;
    addComment(post.id, clean, replyTo?.id);
    setText('');
    onCancelReply();
    onSubmitted?.();
  };

  return (
    <View>
      {replyTo && (
        <View style={styles.replyBanner}>
          <Text style={[type.caption, { flex: 1 }]} numberOfLines={1}>
            {t.reply} → {replyTo.person.name}
          </Text>
          <Pressable onPress={onCancelReply} accessibilityRole="button" accessibilityLabel="Cancel reply" hitSlop={8}>
            <Icon name="x" size={14} color={colors.muted} />
          </Pressable>
        </View>
      )}
      <View style={styles.composerRow}>
        <Avatar initial={mePerson.initial} color={mePerson.color} size={32} />
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder={isQuestion ? t.writeAnswer : t.writeComment}
          placeholderTextColor={colors.faint}
          style={styles.composerInput}
          multiline
          accessibilityLabel={isQuestion ? t.writeAnswer : t.writeComment}
        />
        <Pressable
          onPress={submit}
          disabled={!text.trim()}
          accessibilityRole="button"
          accessibilityLabel="Send"
          style={[styles.sendBtn, !text.trim() && { opacity: 0.4 }]}
        >
          <Icon name="send" size={17} color={colors.white} />
        </Pressable>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Quick comments bottom sheet (open discussions without leaving the feed)
// ---------------------------------------------------------------------------

export function CommentsSheet({
  post,
  onClose,
}: {
  post: CommunityPost | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const { t, communityPosts } = useApp();
  const insets = useSafeAreaInsets();
  const { height: winH } = useWindowDimensions();
  const [replyTo, setReplyTo] = useState<CommunityComment | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Always render the live version of the post so new comments appear instantly.
  const live = post ? communityPosts.find((p) => p.id === post.id) ?? post : null;
  if (!live) return null;
  const isQuestion = live.type === 'question';
  const commentCount = countComments(live.comments);

  return (
    <Modal transparent visible animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'rgba(16,26,38,0.5)' }}>
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel="Close comments" />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[styles.sheet, { maxHeight: Math.round(winH * 0.82), paddingBottom: Math.max(insets.bottom, 14) }]}>
            <View style={styles.sheetHandle} />
            {/* Compact post preview */}
            <View style={styles.sheetPreview}>
              <Avatar initial={live.person.initial} color={live.person.color} size={32} verified={live.person.verified} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={type.smallMedium} numberOfLines={1}>{live.person.name}</Text>
                  <PostTypeBadge postType={live.type} small />
                </View>
                <Text style={[type.small, { marginTop: 2 }]} numberOfLines={2}>{live.text}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm }}>
              <Text style={type.overline}>{responseCountLabel(t, isQuestion, commentCount)}</Text>
              <View style={{ flex: 1 }} />
              <Pressable
                onPress={() => { onClose(); router.push(`/community/${live.id}`); }}
                accessibilityRole="button"
                hitSlop={8}
              >
                <Text style={{ fontFamily: font.semibold, fontSize: 12.5, color: colors.blue }}>Open full post →</Text>
              </Pressable>
            </View>
            <ScrollView
              ref={scrollRef}
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ paddingBottom: spacing.sm }}
              showsVerticalScrollIndicator={false}
            >
              <CommentThread post={live} onReply={setReplyTo} />
            </ScrollView>
            <CommentComposerBar
              post={live}
              replyTo={replyTo}
              onCancelReply={() => setReplyTo(null)}
              onSubmitted={() => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80)}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.lg,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    overflow: 'hidden',
    ...shadow.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  moreBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  media: {
    marginTop: spacing.md,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: 2,
    paddingBottom: 4,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
  },
  bestPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.greenSoft,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: radius.pill,
    marginRight: spacing.sm,
  },
  notice: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    backgroundColor: colors.navy,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    minHeight: 52,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  replyIndent: {
    marginLeft: spacing.xxl,
  },
  commentBubble: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
  },
  bestBubble: {
    borderColor: colors.green,
    borderWidth: 1.4,
    backgroundColor: '#F4FBF7',
  },
  bestTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.green,
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: radius.pill,
    marginBottom: 8,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  commentAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 28,
  },
  replyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.sand,
    borderRadius: radius.sm,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 6,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  composerInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 110,
    borderRadius: 22,
    borderWidth: 1.3,
    borderColor: colors.line,
    backgroundColor: colors.field,
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
    fontFamily: font.regular,
    fontSize: 14.5,
    color: colors.ink,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: spacing.xl,
    paddingTop: 10,
    maxWidth: 430,
    width: '100%',
    alignSelf: 'center',
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.lineStrong,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  sheetPreview: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
});
