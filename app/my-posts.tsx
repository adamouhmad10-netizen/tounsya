import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { listings, people } from '../src/data/mock';
import { useApp } from '../src/state/AppState';
import { colors, font, radius, spacing, type } from '../src/theme/tokens';
import { Icon } from '../src/components/Icon';
import { Badge, BottomSheet, Button, Card, Chip, EmptyState, HeaderBar, Screen } from '../src/components/ui';
import type { Listing } from '../src/data/types';

type Status = 'Active' | 'Paused' | 'Completed';

export default function MyPosts() {
  const { t, myPosts, removePost, user } = useApp();
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All');
  const [toDelete, setToDelete] = useState<Listing | null>(null);
  const [statuses, setStatuses] = useState<Record<string, Status>>({ l1: 'Active', l5: 'Paused' });

  // Sample "existing" posts belonging to the demo account plus anything created in-session.
  const samples = listings.filter((l) => l.user.id === people.amine.id);
  const mine = [...myPosts, ...samples];
  const shown = mine.filter((p) => statusFilter === 'All' || (statuses[p.id] ?? 'Active') === statusFilter);

  const cycleStatus = (id: string) => {
    setStatuses((s) => {
      const cur = s[id] ?? 'Active';
      const next: Status = cur === 'Active' ? 'Paused' : cur === 'Paused' ? 'Completed' : 'Active';
      return { ...s, [id]: next };
    });
  };

  return (
    <Screen>
      <HeaderBar title={`${t.myOffers} & ${t.myRequests.toLowerCase()}`} />

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.xl, flexWrap: 'wrap' }}>
        {(['All', 'Active', 'Paused', 'Completed'] as const).map((s) => (
          <Chip key={s} label={s} selected={statusFilter === s} onPress={() => setStatusFilter(s)} />
        ))}
      </View>

      {shown.length === 0 ? (
        <EmptyState
          title="Nothing here"
          body="Posts you publish appear here, where you can pause, edit or archive them."
        />
      ) : (
        shown.map((p) => {
          const status = statuses[p.id] ?? 'Active';
          return (
            <Card key={p.id} style={{ marginBottom: spacing.md }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Badge kind={p.kind} />
                <Pressable onPress={() => cycleStatus(p.id)} accessibilityRole="button">
                  <View style={[styles.statusPill, status === 'Active' ? styles.statusActive : status === 'Paused' ? styles.statusPaused : styles.statusDone]}>
                    <Text style={styles.statusText}>{status}</Text>
                  </View>
                </Pressable>
                <View style={{ flex: 1 }} />
                <Text style={type.caption}>{p.timeAgo === 'now' ? 'Just now' : `${p.timeAgo} ago`}</Text>
              </View>
              <Text style={type.subheading} numberOfLines={2}>{p.title}</Text>
              <Text style={[type.small, { marginTop: 3 }]} numberOfLines={1}>{p.location}</Text>
              <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md }}>
                <Pressable accessibilityRole="button" style={styles.actionBtn}>
                  <Icon name="edit" size={14} color={colors.blue} />
                  <Text style={[type.smallMedium, { color: colors.blue }]}>Edit</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => cycleStatus(p.id)} style={styles.actionBtn}>
                  <Icon name="refresh" size={14} color={colors.muted} />
                  <Text style={type.smallMedium}>{status === 'Active' ? 'Pause' : 'Set status'}</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => setToDelete(p)} style={styles.actionBtn}>
                  <Icon name="trash" size={14} color={colors.danger} />
                  <Text style={[type.smallMedium, { color: colors.danger }]}>Delete</Text>
                </Pressable>
              </View>
            </Card>
          );
        })
      )}

      <BottomSheet visible={!!toDelete} onClose={() => setToDelete(null)} title="Delete this post?">
        <Text style={[type.body, { color: colors.muted, marginBottom: spacing.xl }]}>
          “{toDelete?.title}” will be removed for everyone. This can’t be undone.
        </Text>
        <Button
          label="Yes, delete it"
          variant="coral"
          onPress={() => {
            if (toDelete) removePost(toDelete.id);
            setToDelete(null);
          }}
        />
        <Button label={t.cancel} variant="ghost" onPress={() => setToDelete(null)} style={{ marginTop: spacing.xs }} />
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statusPill: {
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusActive: { backgroundColor: colors.greenSoft },
  statusPaused: { backgroundColor: colors.amberSoft },
  statusDone: { backgroundColor: colors.sand },
  statusText: {
    fontFamily: font.semibold,
    fontSize: 11,
    color: colors.ink,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
});
