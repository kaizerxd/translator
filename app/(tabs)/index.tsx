import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SceneCard } from '@/components/learning/scene-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SCENES } from '@/data/scenes';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.header}>
        <ThemedText type="title">Aprende inglés</ThemedText>
        <ThemedText style={styles.subtitle}>
          Tarjetas con fotos reales e audio para aprender vocabulario en contexto.
        </ThemedText>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {SCENES.map((scene) => (
          <SceneCard
            key={scene.id}
            scene={scene}
            onPress={() => router.push(`/scene/${scene.id}`)}
          />
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    gap: 8,
    marginBottom: 20,
  },
  subtitle: {
    opacity: 0.7,
    lineHeight: 22,
  },
  list: {
    gap: 14,
    paddingBottom: 32,
  },
});
