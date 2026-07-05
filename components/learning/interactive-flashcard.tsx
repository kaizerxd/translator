import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';

import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { AudioButton } from '@/components/learning/audio-button';
import { ThemedText } from '@/components/themed-text';
import { VocabularyItem } from '@/types/scene';
import { speakEnglish } from '@/utils/speech';

type InteractiveFlashcardProps = {
  item: VocabularyItem;
  isFlipped: boolean;
  onFlip: () => void;
};

export function InteractiveFlashcard({ item, isFlipped, onFlip }: InteractiveFlashcardProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withSpring(isFlipped ? 180 : 0, { damping: 18, stiffness: 120 });
  }, [isFlipped, rotation]);

  useEffect(() => {
    if (isFlipped) {
      speakEnglish(item.word);
    }
  }, [isFlipped, item.word]);

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1200 }, { rotateY: `${rotation.value}deg` }],
    opacity: rotation.value > 90 ? 0 : 1,
    zIndex: rotation.value > 90 ? 0 : 1,
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1200 }, { rotateY: `${rotation.value - 180}deg` }],
    opacity: rotation.value > 90 ? 1 : 0,
    zIndex: rotation.value > 90 ? 1 : 0,
  }));

  const handleFlip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onFlip();
  };

  return (
    <Pressable onPress={handleFlip} style={styles.wrapper}>
      <Animated.View style={[styles.card, styles.cardFront, frontStyle]}>
        <View style={styles.illustrationArea}>
          <VocabularyPhoto uri={item.imageUrl} width={200} height={200} borderRadius={16} />
        </View>
        <ThemedText style={styles.tapHint}>Toca para descubrir</ThemedText>
        <View style={styles.flipBadge}>
          <ThemedText style={styles.flipBadgeText}>?</ThemedText>
        </View>
      </Animated.View>

      <Animated.View style={[styles.card, styles.cardBack, backStyle]}>
        <View style={styles.wordRow}>
          <ThemedText style={styles.englishWord}>{item.word}</ThemedText>
          <AudioButton word={item.word} variant="light" />
        </View>
        <ThemedText style={styles.translation}>{item.translation}</ThemedText>
        {item.hint ? <ThemedText style={styles.hint}>{item.hint}</ThemedText> : null}
        <ThemedText style={styles.tapHintBack}>Toca para volver · 🔊 escuchar</ThemedText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    minHeight: 300,
  },
  card: {
    position: 'absolute',
    width: '100%',
    minHeight: 300,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    borderWidth: 2,
  },
  cardFront: {
    backgroundColor: '#fff',
    borderColor: '#D0E8EF',
    shadowColor: '#0a7ea4',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  cardBack: {
    backgroundColor: '#0a7ea4',
    borderColor: '#086888',
  },
  illustrationArea: {
    paddingVertical: 16,
  },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tapHint: {
    marginTop: 12,
    fontSize: 15,
    opacity: 0.5,
    fontWeight: '500',
  },
  tapHintBack: {
    marginTop: 16,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  flipBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F4F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flipBadgeText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0a7ea4',
  },
  englishWord: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
  },
  translation: {
    fontSize: 22,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 8,
    fontWeight: '600',
  },
  hint: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 12,
  },
});
