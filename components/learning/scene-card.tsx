import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SCENE_SETTINGS } from '@/data/scenes';
import { LearningScene } from '@/types/scene';

type SceneCardProps = {
  scene: LearningScene;
  onPress: () => void;
};

export function SceneCard({ scene, onPress }: SceneCardProps) {
  const previewItems = scene.items.slice(0, 4);
  const settingInfo = SCENE_SETTINGS[scene.setting];

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <ThemedView style={styles.card}>
        <View style={styles.headerRow}>
          <View style={[styles.badge, { backgroundColor: settingInfo.color + '22' }]}>
            <ThemedText style={[styles.badgeText, { color: settingInfo.color }]}>
              {settingInfo.label}
            </ThemedText>
          </View>
          <ThemedText style={styles.meta}>{scene.items.length} tarjetas</ThemedText>
        </View>
        <View style={styles.previewRow}>
          {previewItems.map((item) => (
            <View key={item.id} style={styles.previewItem}>
              <VocabularyPhoto uri={item.imageUrl} width={44} height={44} borderRadius={8} />
            </View>
          ))}
        </View>
        <ThemedText type="subtitle">{scene.title}</ThemedText>
        <ThemedText style={styles.description}>{scene.description}</ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#D0E8EF',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  previewItem: {
    backgroundColor: '#F4FAFC',
    borderRadius: 10,
    padding: 4,
  },
  description: {
    opacity: 0.75,
    lineHeight: 22,
  },
  meta: {
    fontSize: 13,
    opacity: 0.55,
    fontWeight: '600',
  },
});
