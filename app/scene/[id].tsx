import { Pressable, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScenePlayer } from '@/components/learning/scene-player';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getSceneById } from '@/data/scenes';

export default function SceneScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scene = getSceneById(id ?? '');

  if (!scene) {
    return (
      <ThemedView style={[styles.container, { paddingTop: insets.top + 16 }]}>
        <Stack.Screen options={{ title: 'Escena no encontrada' }} />
        <ThemedText type="subtitle">No encontramos esta escena.</ThemedText>
        <Pressable onPress={() => router.back()}>
          <ThemedText type="link">Volver</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: scene.title,
          headerBackTitle: 'Escenas',
        }}
      />
      <ScenePlayer scene={scene} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 4,
  },
});
