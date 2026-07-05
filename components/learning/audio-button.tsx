import { Pressable, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';

import { speakEnglish } from '@/utils/speech';

type AudioButtonProps = {
  word: string;
  size?: number;
  color?: string;
  variant?: 'light' | 'dark';
};

export function AudioButton({
  word,
  size = 22,
  color,
  variant = 'dark',
}: AudioButtonProps) {
  const iconColor = color ?? (variant === 'light' ? '#fff' : '#0a7ea4');

  return (
    <Pressable
      style={[styles.button, variant === 'light' && styles.buttonLight]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        speakEnglish(word);
      }}
      hitSlop={8}>
      <Ionicons name="volume-high" size={size} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F4F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLight: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
});
