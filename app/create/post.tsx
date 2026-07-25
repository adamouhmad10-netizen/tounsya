import React, { useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppState';
import { colors, font, radius, spacing, type } from '../../src/theme/tokens';
import type { CommunityPost, CommunityPostType, IllustrationName } from '../../src/data/types';
import { postTypeMeta, PostTypeBadge } from '../../src/components/community';
import { Illustration } from '../../src/components/Illustration';
import { Icon, type IconName } from '../../src/components/Icon';
import { Avatar, Button, Field, HeaderBar } from '../../src/components/ui';

const TYPE_ORDER: CommunityPostType[] = ['moment', 'question', 'info', 'recommendation', 'general'];
const MAX_CHARS = 500;
const MAX_MOMENT_SENTENCES = 3;

/** Prototype media: each source produces an illustration placeholder. */
const mediaSources: { id: string; label: string; icon: IconName; illustration: IllustrationName; tint: string }[] = [
  { id: 'photo', label: 'Add Photo', icon: 'image', illustration: 'sunSea', tint: colors.tealSoft },
  { id: 'gif', label: 'Add GIF', icon: 'sparkle', illustration: 'bunting', tint: colors.pinkSoft },
  { id: 'camera', label: 'Camera', icon: 'camera', illustration: 'archDoor', tint: colors.sand },
  { id: 'gallery', label: 'Gallery', icon: 'grid', illustration: 'jasmine', tint: colors.cream },
];

export default function CreateCommunityPost() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ edit?: string; type?: string }>();
  const {
    t, user, mePerson, communityPosts, addCommunityPost, updateCommunityPost, simulateCommunityReply,
  } = useApp();

  const editing = useMemo(
    () => (params.edit ? communityPosts.find((p) => p.id === params.edit) : undefined),
    [params.edit, communityPosts],
  );

  const meta = postTypeMeta(t);
  const [postType, setPostType] = useState<CommunityPostType | null>(
    editing?.type ?? (TYPE_ORDER.includes(params.type as CommunityPostType) ? (params.type as CommunityPostType) : null),
  );
  const [step, setStep] = useState<'type' | 'compose'>(editing || postType ? 'compose' : 'type');
  const [selected, setSelected] = useState<CommunityPostType | null>(postType);
  const [text, setText] = useState(editing?.text ?? '');
  const [media, setMedia] = useState<{ illustration: IllustrationName; tint: string; label: string } | null>(
    editing?.illustration ? { illustration: editing.illustration, tint: editing.tint ?? colors.sand, label: editing.mediaLabel ?? 'Photo' } : null,
  );
  const [withLocation, setWithLocation] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const publishing = useRef(false);

  // -- Step 1: choose a type --------------------------------------------------

  if (step === 'type') {
    return (
      <View style={{ flex: 1, backgroundColor: colors.cream }}>
        <ScrollView
          contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 40 + insets.bottom }}
          showsVerticalScrollIndicator={false}
        >
          <HeaderBar title={t.communityPost} />
          <Text style={[type.title, { marginBottom: 6 }]}>What would you like to share?</Text>
          <Text style={[type.small, { marginBottom: spacing.xl }]}>
            Community posts are separate from offers and requests — they’re for talking with each other.
          </Text>

          {TYPE_ORDER.map((tt) => {
            const m = meta[tt];
            const isSel = selected === tt;
            return (
              <Pressable
                key={tt}
                onPress={() => setSelected(tt)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSel }}
                accessibilityLabel={`${m.label}. ${m.hint}`}
                style={({ pressed }) => [styles.typeCard, isSel && styles.typeCardSelected, pressed && { opacity: 0.9 }]}
              >
                <View style={[styles.typeIcon, { backgroundColor: m.bg }]}>
                  <Icon name={m.icon} size={21} color={m.fg} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={type.subheading}>{m.label}</Text>
                  <Text style={[type.small, { marginTop: 2 }]}>{m.hint}</Text>
                </View>
                <View style={[styles.radio, isSel && styles.radioSelected]}>
                  {isSel && <Icon name="check" size={13} color={colors.white} strokeWidth={3} />}
                </View>
              </Pressable>
            );
          })}

          <Button
            label={t.continue}
            disabled={!selected}
            onPress={() => {
              if (!selected) return;
              setPostType(selected);
              setStep('compose');
            }}
            style={{ marginTop: spacing.md }}
          />
        </ScrollView>
      </View>
    );
  }

  // -- Step 2: universal composer ---------------------------------------------

  const activeType = postType ?? 'general';
  const m = meta[activeType];
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const momentTooLong = activeType === 'moment' && sentences > MAX_MOMENT_SENTENCES;
  const overChars = text.length > MAX_CHARS;
  const empty = text.trim().length === 0 && !media;
  const canPublish = !empty && !momentTooLong && !overChars;

  const publish = () => {
    if (publishing.current) return; // prevents accidental duplicate publishing
    if (empty) {
      setError('Write something or add a photo before publishing.');
      return;
    }
    if (momentTooLong) {
      setError('Moments stay light — keep it to 3 sentences.');
      return;
    }
    if (overChars) {
      setError(`Posts are limited to ${MAX_CHARS} characters.`);
      return;
    }
    publishing.current = true;

    if (editing) {
      updateCommunityPost(editing.id, {
        type: activeType,
        text: text.trim(),
        illustration: media?.illustration,
        tint: media?.tint,
        mediaLabel: media?.label,
      });
      router.replace(`/community/${editing.id}`);
      return;
    }

    const id = `cp${Date.now()}`;
    const post: CommunityPost = {
      id,
      type: activeType,
      person: mePerson,
      location: withLocation ? `${user.city}, ${user.country}` : 'Somewhere in the diaspora',
      timeAgo: 'Just now',
      text: text.trim(),
      illustration: media?.illustration,
      tint: media?.tint,
      mediaLabel: media?.label,
      likes: 0,
      comments: [],
      mine: true,
    };
    addCommunityPost(post);
    simulateCommunityReply(id);
    router.replace(`/community/${id}?published=1`);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.cream }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: spacing.xl, paddingBottom: 60 + insets.bottom }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <HeaderBar title={editing ? t.edit : t.communityPost} />

        {/* Author + selected type */}
        <View style={styles.userRow}>
          <Avatar initial={user.initial} color={colors.navy} size={42} verified={user.verified} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={type.bodyMedium} numberOfLines={1}>{user.name}</Text>
            <Text style={type.caption}>visible to the community</Text>
          </View>
          <Pressable
            onPress={() => { setSelected(activeType); setStep('type'); }}
            accessibilityRole="button"
            accessibilityLabel="Change post type"
            hitSlop={8}
            style={{ alignItems: 'flex-end', gap: 3 }}
          >
            <PostTypeBadge postType={activeType} />
            <Text style={[type.caption, { color: colors.blue }]}>Change</Text>
          </Pressable>
        </View>

        <Field
          label={m.label}
          multiline
          value={text}
          onChangeText={(v) => { setText(v); setError(null); }}
          placeholder={m.placeholder}
        />

        {/* Counter */}
        <View style={{ flexDirection: 'row', marginTop: -10, marginBottom: spacing.md }}>
          <View style={{ flex: 1 }} />
          {activeType === 'moment' ? (
            <Text style={[type.caption, momentTooLong && { color: colors.coralDeep }]}>
              {sentences}/{MAX_MOMENT_SENTENCES} sentences
            </Text>
          ) : (
            <Text style={[type.caption, overChars && { color: colors.coralDeep }]}>
              {text.length}/{MAX_CHARS}
            </Text>
          )}
        </View>

        {/* Media */}
        <Text style={[type.overline, { marginBottom: spacing.sm }]}>Photo or GIF · optional</Text>
        {media ? (
          <View style={styles.mediaPreview}>
            <Illustration name={media.illustration} width="100%" height={140} background={media.tint} />
            <View style={styles.mediaBar}>
              <Text style={[type.caption, { color: colors.white, flex: 1 }]} numberOfLines={1}>{media.label} added</Text>
              <Pressable
                onPress={() => setMedia(null)}
                accessibilityRole="button"
                accessibilityLabel="Remove media"
                hitSlop={8}
                style={styles.mediaAction}
              >
                <Icon name="trash" size={14} color={colors.white} />
                <Text style={[type.caption, { color: colors.white }]}>Remove</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
        <View style={styles.mediaRow}>
          {mediaSources.map((src) => (
            <Pressable
              key={src.id}
              onPress={() => setMedia({ illustration: src.illustration, tint: src.tint, label: src.label.replace('Add ', '') })}
              accessibilityRole="button"
              accessibilityLabel={media ? `Replace with ${src.label}` : src.label}
              style={({ pressed }) => [styles.mediaBtn, pressed && { backgroundColor: colors.sand }]}
            >
              <Icon name={src.icon} size={17} color={colors.blue} />
              <Text style={styles.mediaBtnLabel} numberOfLines={1}>{media ? src.label.replace('Add ', '') : src.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Location */}
        <Pressable
          onPress={() => setWithLocation((v) => !v)}
          accessibilityRole="button"
          accessibilityState={{ selected: withLocation }}
          style={[styles.locationChip, withLocation && { backgroundColor: colors.blueSoft, borderColor: colors.blue }]}
        >
          <Icon name="mapPin" size={15} color={withLocation ? colors.blue : colors.faint} />
          <Text style={[type.smallMedium, withLocation && { color: colors.blue }]}>
            {withLocation ? `${user.city}, ${user.country}` : 'Add location'}
          </Text>
          {withLocation && <Icon name="x" size={13} color={colors.blue} />}
        </Pressable>

        {error && (
          <View style={styles.errorBox}>
            <Icon name="alert" size={15} color={colors.danger} />
            <Text style={[type.small, { color: colors.danger, flex: 1 }]}>{error}</Text>
          </View>
        )}

        <Button
          label={editing ? t.saveChanges : t.publish}
          disabled={!canPublish}
          onPress={publish}
          style={{ marginTop: spacing.lg }}
        />
        <Button label={t.cancel} variant="ghost" onPress={() => router.back()} style={{ marginTop: spacing.sm }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  typeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1.4,
    borderColor: colors.line,
    padding: spacing.lg,
    marginBottom: spacing.md,
    minHeight: 76,
  },
  typeCardSelected: {
    borderColor: colors.teal,
    backgroundColor: '#FDFBF3',
  },
  typeIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.6,
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: colors.teal,
    borderColor: colors.teal,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  mediaPreview: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  mediaBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(16,26,38,0.55)',
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  mediaAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 28,
  },
  mediaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  mediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderColor: colors.line,
    minHeight: 44,
  },
  mediaBtnLabel: {
    fontFamily: font.medium,
    fontSize: 12.5,
    color: colors.ink,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderColor: colors.line,
    minHeight: 44,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.coralSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginTop: spacing.md,
  },
});
