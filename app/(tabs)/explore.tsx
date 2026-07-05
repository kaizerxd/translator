import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const STEPS = [
  {
    title: 'Mira la foto',
    text: 'Cada tarjeta muestra una foto real del objeto. Intenta adivinar antes de voltear.',
  },
  {
    title: 'Toca para voltear',
    text: 'Al voltear la tarjeta escuchas la pronunciación en inglés y ves la traducción.',
  },
  {
    title: 'Practica con el quiz',
    text: 'Al terminar todas las tarjetas, responde preguntas para reforzar lo aprendido.',
  },
];

const FUTURE_IDEAS = [
  'Deslizar tarjetas como un mazo',
  'Escenas con diálogos entre personajes',
  'Más idiomas además del inglés',
  'Modo repaso aleatorio',
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedText type="title">Flashcards interactivas</ThemedText>
        <ThemedText style={styles.intro}>
          Aprende vocabulario con tarjetas de fotos reales que puedes voltear, en escenas con
          contexto visual.
        </ThemedText>

        <View style={styles.section}>
          {STEPS.map((step, index) => (
            <View key={step.title} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <ThemedText style={styles.stepNumberText}>{index + 1}</ThemedText>
              </View>
              <View style={styles.stepText}>
                <ThemedText type="defaultSemiBold">{step.title}</ThemedText>
                <ThemedText style={styles.stepDescription}>{step.text}</ThemedText>
              </View>
            </View>
          ))}
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Próximamente
        </ThemedText>
        <View style={styles.section}>
          {FUTURE_IDEAS.map((idea) => (
            <ThemedText key={idea} style={styles.idea}>
              • {idea}
            </ThemedText>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  content: {
    gap: 16,
    paddingBottom: 32,
  },
  intro: {
    opacity: 0.7,
    lineHeight: 22,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    marginTop: 8,
  },
  stepCard: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: '#F4FAFC',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#D0E8EF',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  stepText: {
    flex: 1,
    gap: 4,
  },
  stepDescription: {
    opacity: 0.7,
    lineHeight: 21,
  },
  idea: {
    opacity: 0.75,
    lineHeight: 24,
  },
});
