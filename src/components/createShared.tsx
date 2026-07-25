import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, font, radius, spacing, type } from '../theme/tokens';
import { Icon } from './Icon';
import { CircleButton, Toggle } from './ui';

/**
 * The create-flow header: a centred title with a back button, as the approved
 * create frames draw it (`01-create-offer`, `02-create-request`, …).
 */
export function CreateHeader({ title, fallback }: { title: string; fallback: string }) {
  const router = useRouter();
  return (
    <View style={createHeaderStyles.row}>
      <CircleButton icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback as never))} />
      <Text style={createHeaderStyles.title}>{title}</Text>
      <View style={{ width: 44 }} />
    </View>
  );
}

const createHeaderStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21, color: colors.ink },
});

/** Free / € amount segmented control, as the create frames draw it. */
export function PricePills({ free, onFree, price, onPrice }: {
  free: boolean; onFree: (v: boolean) => void; price: string; onPrice: (v: string) => void;
}) {
  return (
    <View style={priceStyles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: free }}
        onPress={() => onFree(true)}
        style={[priceStyles.pill, free ? priceStyles.pillFreeActive : priceStyles.pillIdle]}
      >
        <Text style={[priceStyles.pillLabel, { color: free ? colors.green : colors.muted }]}>Free</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: !free }}
        onPress={() => onFree(false)}
        style={[priceStyles.pill, !free ? priceStyles.pillAmountActive : priceStyles.pillIdle]}
      >
        <Text style={[priceStyles.pillLabel, { color: !free ? colors.ink : colors.faint }]}>
          {!free && price ? `€${price.replace(/[^\d]/g, '')}` : '€ amount'}
        </Text>
      </Pressable>
    </View>
  );
}

const priceStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  pill: { flex: 1, height: 52, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', borderWidth: 1.4 },
  pillIdle: { backgroundColor: colors.white, borderColor: colors.line },
  pillFreeActive: { backgroundColor: colors.greenSoft, borderColor: colors.green },
  pillAmountActive: { backgroundColor: colors.white, borderColor: colors.line },
  pillLabel: { fontFamily: font.semibold, fontSize: 15 },
});

/** Photo picker mock: five slots, tap to "add". */
export function PhotoPicker({ count, onAdd }: { count: number; onAdd: () => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg }}>
      <Pressable onPress={onAdd} accessibilityRole="button" accessibilityLabel="Add photo" style={[styles.slot, styles.addSlot]}>
        <Icon name="camera" size={18} color={colors.blue} />
        <Text style={[type.caption, { color: colors.blue }]}>Add</Text>
      </Pressable>
      {Array.from({ length: 4 }).map((_, i) => (
        <View key={i} style={[styles.slot, styles.photoSlot, i < count && styles.photoFilled]}>
          {i < count ? <Icon name="image" size={18} color={colors.teal} /> : null}
        </View>
      ))}
    </View>
  );
}

/** Anonymous posting block: explains the state and requires an alternate contact. */
export function AnonymousBlock({
  anonymous,
  onToggle,
  contact,
  onContact,
}: {
  anonymous: boolean;
  onToggle: (v: boolean) => void;
  contact: string | null;
  onContact: (c: string) => void;
}) {
  return (
    <View style={styles.anonBox}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text style={type.bodyMedium}>Post anonymously</Text>
          <Text style={type.caption}>Your name, photo and profile stay hidden</Text>
        </View>
        <Toggle value={anonymous} onChange={onToggle} />
      </View>
      {anonymous && (
        <View style={{ marginTop: spacing.md }}>
          <View style={styles.anonNote}>
            <Icon name="eye" size={15} color={colors.muted} />
            <Text style={[type.caption, { flex: 1, lineHeight: 16 }]}>
              Anonymous posts don’t show a verified badge. People will reach you only through the contact you choose below.
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: spacing.md }}>
            {['WhatsApp', 'Telegram', 'Email'].map((c) => (
              <Pressable
                key={c}
                onPress={() => onContact(c)}
                accessibilityRole="button"
                accessibilityState={{ selected: contact === c }}
                style={[styles.contactChip, contact === c && styles.contactChipActive]}
              >
                <Text style={[type.smallMedium, contact === c && { color: colors.white }]}>{c}</Text>
              </Pressable>
            ))}
          </View>
          {!contact && (
            <Text style={[type.caption, { color: colors.coralDeep, marginTop: 8 }]}>
              An alternative contact is required for anonymous posts.
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

/** Contact method selector for normal posts. */
export function ContactMethodRow({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.lg }}>
      {['In-app chat', 'WhatsApp', 'Telegram'].map((c) => (
        <Pressable
          key={c}
          onPress={() => onChange(c)}
          accessibilityRole="button"
          accessibilityState={{ selected: value === c }}
          style={[styles.contactChip, value === c && styles.contactChipActive]}
        >
          <Text style={[type.smallMedium, value === c && { color: colors.white }]}>{c}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  // The five slots share the row width instead of using a fixed 62 px box, so
  // they stay square and evenly spaced from 320 px up. 62 px is the cap, which
  // is exactly what the reference 390 px frame resolves to.
  slot: {
    flex: 1,
    minWidth: 0,
    maxWidth: 62,
    aspectRatio: 1,
  },
  addSlot: {
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.blue,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  photoSlot: {
    borderRadius: radius.md,
    borderWidth: 1.3,
    borderColor: colors.line,
    backgroundColor: colors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoFilled: {
    backgroundColor: colors.tealSoft,
    borderColor: colors.teal,
  },
  anonBox: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: colors.line,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  anonNote: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.sand,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  contactChip: {
    flex: 1,
    height: 42,
    borderRadius: radius.pill,
    borderWidth: 1.3,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactChipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue,
  },
});
