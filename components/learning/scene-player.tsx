import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import { PresenterScene } from '@/components/illustrations/presenter-scene';
import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { AudioButton } from '@/components/learning/audio-button';
import { InteractiveFlashcard } from '@/components/learning/interactive-flashcard';
import { QuizPanel } from '@/components/learning/quiz-panel';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { LearningScene, ScenePhase, VocabularyItem } from '@/types/scene';
import { stopSpeech } from '@/utils/speech';

type ScenePlayerProps = {
  scene: LearningScene;
};

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizOptions(correct: VocabularyItem, allItems: VocabularyItem[]): string[] {
  const distractors = allItems
    .filter((item) => item.id !== correct.id)
    .map((item) => item.word);
  const picked = shuffle(distractors).slice(0, 3);
  return shuffle([correct.word, ...picked]);
}

function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === current && styles.dotActive,
            index < current && styles.dotDone,
          ]}
        />
      ))}
    </View>
  );
}

export function ScenePlayer({ scene }: ScenePlayerProps) {
  const [phase, setPhase] = useState<ScenePhase>('intro');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  const currentItem = scene.items[cardIndex];
  const quizItem = scene.items[quizIndex];
  const quizOptions = useMemo(
    () => (quizItem ? buildQuizOptions(quizItem, scene.items) : []),
    [quizItem, scene.items],
  );

  useEffect(() => () => stopSpeech(), []);

  const startScene = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPhase('flashcards');
    setCardIndex(0);
    setIsFlipped(false);
    setQuizIndex(0);
    setScore(0);
    setLastAnswerCorrect(null);
  };

  const goToNextCard = () => {
    stopSpeech();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (cardIndex + 1 >= scene.items.length) {
      setPhase('quiz');
      setQuizIndex(0);
    } else {
      setCardIndex((i) => i + 1);
      setIsFlipped(false);
    }
  };

  const handleQuizAnswer = (correct: boolean) => {
    setLastAnswerCorrect(correct);
    if (correct) setScore((s) => s + 1);

    setTimeout(() => {
      setLastAnswerCorrect(null);
      if (quizIndex + 1 >= scene.items.length) {
        setPhase('complete');
      } else {
        setQuizIndex((i) => i + 1);
      }
    }, 700);
  };

  const restart = () => {
    stopSpeech();
    setPhase('intro');
    setCardIndex(0);
    setIsFlipped(false);
    setQuizIndex(0);
    setScore(0);
    setLastAnswerCorrect(null);
  };

  if (phase === 'intro') {
    return (
      <ThemedView style={styles.container}>
        <PresenterScene
          imageUrl={scene.items[0].imageUrl}
          isPresenting={false}
          setting={scene.setting}
        />
        <View style={styles.introContent}>
          <ThemedText type="title" style={styles.title}>
            {scene.title}
          </ThemedText>
          <ThemedText style={styles.description}>{scene.description}</ThemedText>
          <ThemedText style={styles.instructions}>
            Voltea cada tarjeta para ver la palabra en inglés y escuchar la pronunciación. Luego
            practica con el quiz.
          </ThemedText>
          <Pressable style={styles.primaryButton} onPress={startScene}>
            <ThemedText style={styles.primaryButtonText}>Empezar tarjetas</ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    );
  }

  if (phase === 'flashcards') {
    return (
      <ThemedView style={styles.container}>
        <PresenterScene
          imageUrl={currentItem.imageUrl}
          isPresenting
          setting={scene.setting}
        />
        <ProgressDots total={scene.items.length} current={cardIndex} />
        <ThemedText style={styles.stepLabel}>
          Tarjeta {cardIndex + 1} de {scene.items.length}
        </ThemedText>
        <InteractiveFlashcard
          item={currentItem}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped((f) => !f)}
        />
        <Pressable
          style={[styles.primaryButton, !isFlipped && styles.buttonDisabled]}
          disabled={!isFlipped}
          onPress={goToNextCard}>
          <ThemedText style={styles.primaryButtonText}>
            {cardIndex + 1 >= scene.items.length ? 'Ir al quiz →' : 'Siguiente tarjeta →'}
          </ThemedText>
        </Pressable>
        {!isFlipped ? (
          <ThemedText style={styles.flipReminder}>Voltea la tarjeta para continuar</ThemedText>
        ) : null}
      </ThemedView>
    );
  }

  if (phase === 'quiz') {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="subtitle" style={styles.quizTitle}>
          ¡Hora de practicar!
        </ThemedText>
        {lastAnswerCorrect !== null ? (
          <ThemedText
            style={[
              styles.feedback,
              lastAnswerCorrect ? styles.feedbackCorrect : styles.feedbackWrong,
            ]}>
            {lastAnswerCorrect ? '✓ ¡Correcto!' : `✗ Era "${quizItem.word}"`}
          </ThemedText>
        ) : (
          <QuizPanel
            item={quizItem}
            options={quizOptions}
            onAnswer={handleQuizAnswer}
            questionNumber={quizIndex + 1}
            totalQuestions={scene.items.length}
          />
        )}
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.completeEmoji}>🎉</ThemedText>
      <ThemedText type="title" style={styles.title}>
        ¡Sesión completada!
      </ThemedText>
      <ThemedText style={styles.scoreText}>
        Acertaste {score} de {scene.items.length}
      </ThemedText>
      <View style={styles.summaryList}>
        {scene.items.map((item) => (
          <View key={item.id} style={styles.summaryRow}>
            <VocabularyPhoto uri={item.imageUrl} width={40} height={40} borderRadius={8} />
            <ThemedText type="defaultSemiBold">{item.word}</ThemedText>
            <ThemedText style={styles.summaryTranslation}>— {item.translation}</ThemedText>
            <AudioButton word={item.word} size={18} />
          </View>
        ))}
      </View>
      <Pressable style={styles.primaryButton} onPress={restart}>
        <ThemedText style={styles.primaryButtonText}>Repetir sesión</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    opacity: 0.75,
    lineHeight: 24,
  },
  instructions: {
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.65,
    fontSize: 15,
  },
  introContent: {
    gap: 16,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D0E8EF',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#0a7ea4',
  },
  dotDone: {
    backgroundColor: '#7EC8E3',
  },
  stepLabel: {
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.5,
    fontSize: 13,
  },
  flipReminder: {
    textAlign: 'center',
    fontSize: 13,
    opacity: 0.45,
    marginTop: -8,
  },
  primaryButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  quizTitle: {
    textAlign: 'center',
  },
  feedback: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    paddingVertical: 40,
  },
  feedbackCorrect: {
    color: '#2E7D32',
  },
  feedbackWrong: {
    color: '#D64545',
  },
  completeEmoji: {
    fontSize: 64,
    textAlign: 'center',
  },
  scoreText: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  summaryList: {
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F4FAFC',
    borderRadius: 10,
    padding: 10,
  },
  summaryTranslation: {
    flex: 1,
    opacity: 0.65,
  },
});
