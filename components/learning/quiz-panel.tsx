import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { AudioButton } from '@/components/learning/audio-button';
import { ThemedText } from '@/components/themed-text';
import { VocabularyItem } from '@/types/scene';

type QuizPanelProps = {
  item: VocabularyItem;
  options: string[];
  onAnswer: (correct: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
};

export function QuizPanel({
  item,
  options,
  onAnswer,
  questionNumber,
  totalQuestions,
}: QuizPanelProps) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.progress}>
        Pregunta {questionNumber} de {totalQuestions}
      </ThemedText>
      <ThemedText style={styles.prompt}>¿Cómo se dice en inglés?</ThemedText>
      <View style={styles.itemDisplay}>
        <View style={styles.illustrationFrame}>
          <VocabularyPhoto uri={item.imageUrl} width={140} height={140} borderRadius={16} />
        </View>
        <ThemedText type="subtitle">{item.translation}</ThemedText>
        <AudioButton word={item.word} />
      </View>
      <View style={styles.options}>
        {options.map((option) => (
          <Pressable
            key={option}
            style={({ pressed }) => [styles.option, pressed && styles.optionPressed]}
            onPress={() => {
              const correct = option === item.word;
              Haptics.notificationAsync(
                correct
                  ? Haptics.NotificationFeedbackType.Success
                  : Haptics.NotificationFeedbackType.Error,
              );
              onAnswer(correct);
            }}>
            <ThemedText type="defaultSemiBold">{option}</ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    width: '100%',
  },
  progress: {
    fontSize: 13,
    opacity: 0.6,
    textAlign: 'center',
  },
  prompt: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  itemDisplay: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  illustrationFrame: {
    backgroundColor: '#F4FAFC',
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: '#D0E8EF',
  },
  options: {
    gap: 10,
  },
  option: {
    backgroundColor: '#E8F4F8',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C9DFE8',
  },
  optionPressed: {
    opacity: 0.8,
  },
});
