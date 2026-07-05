import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { useEffect } from 'react';

import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { ThemedText } from '@/components/themed-text';
import { LearningScene } from '@/types/scene';

type PresenterSceneProps = {
  imageUrl: string | null;
  isPresenting: boolean;
  setting: LearningScene['setting'];
};

function PersonFigure({ shirtColor = '#5B8DEF' }: { shirtColor?: string }) {
  return (
    <Svg width={90} height={110} viewBox="0 0 90 110">
      <Ellipse cx="45" cy="28" rx="18" ry="20" fill="#FFCBAA" />
      <Path d="M30 24c2-6 10-8 15-6" stroke="#5D4037" strokeWidth="3" fill="none" />
      <Circle cx="38" cy="26" r="2" fill="#3D3D3D" />
      <Circle cx="52" cy="26" r="2" fill="#3D3D3D" />
      <Path d="M40 34 Q45 38 50 34" stroke="#D4846A" strokeWidth="2" fill="none" />
      <Path d={`M27 48 Q45 56 63 48 L58 90 Q45 96 32 90 Z`} fill={shirtColor} />
      <Path d="M18 52 L27 48 L32 72 L14 78 Z" fill="#FFCBAA" />
      <Path d="M72 52 L63 48 L58 72 L76 78 Z" fill="#FFCBAA" />
      <Path d="M32 90 L28 108 M58 90 L62 108" stroke="#4A5568" strokeWidth="8" strokeLinecap="round" />
    </Svg>
  );
}

function ChairFigure() {
  return (
    <Svg width={70} height={80} viewBox="0 0 70 80">
      <Rect x="10" y="30" width="50" height="6" rx="2" fill="#8B6914" />
      <Rect x="14" y="36" width="42" height="34" rx="4" fill="#A67C52" />
      <Rect x="8" y="18" width="8" height="52" rx="2" fill="#8B6914" />
      <Path d="M8 18 Q35 8 62 18" stroke="#8B6914" strokeWidth="6" fill="none" />
      <Rect x="12" y="70" width="6" height="10" rx="1" fill="#6B4F2A" />
      <Rect x="52" y="70" width="6" height="10" rx="1" fill="#6B4F2A" />
    </Svg>
  );
}

function SittingBackground() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <Rect x="0" y="0" width="320" height="200" fill="#EEF6FA" />
      <Rect x="0" y="160" width="320" height="40" fill="#D4E8F0" />
      <Rect x="240" y="30" width="50" height="40" rx="4" fill="#fff" stroke="#C9DFE8" strokeWidth="2" />
      <Circle cx="265" cy="50" r="12" fill="#FFE066" opacity="0.6" />
    </Svg>
  );
}

function KitchenBackground() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <Rect x="0" y="0" width="320" height="200" fill="#FFF5EB" />
      <Rect x="0" y="120" width="320" height="80" fill="#F0E0D0" />
      <Rect x="0" y="100" width="320" height="24" fill="#D4A574" />
      <Rect x="20" y="40" width="60" height="50" rx="4" fill="#E8DFC8" stroke="#C9B896" strokeWidth="2" />
      <Rect x="240" y="30" width="60" height="70" rx="4" fill="#B2BEC3" stroke="#95A5A6" strokeWidth="2" />
      <Circle cx="270" cy="50" r="8" fill="#74B9FF" opacity="0.4" />
    </Svg>
  );
}

function StreetBackground() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <Rect x="0" y="0" width="320" height="120" fill="#87CEEB" />
      <Circle cx="260" cy="40" r="24" fill="#FFE066" opacity="0.8" />
      <Rect x="0" y="120" width="320" height="80" fill="#95A5A6" />
      <Rect x="0" y="140" width="320" height="8" fill="#fff" opacity="0.8" />
      <Rect x="0" y="160" width="320" height="8" fill="#fff" opacity="0.8" />
      <Rect x="20" y="80" width="40" height="40" fill="#6B8F3C" rx="4" />
      <Rect x="260" y="70" width="40" height="50" fill="#BDC3C7" />
    </Svg>
  );
}

function StoreBackground() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <Rect x="0" y="0" width="320" height="200" fill="#F8F0FF" />
      <Rect x="0" y="150" width="320" height="50" fill="#E8D5F2" />
      <Rect x="20" y="30" width="280" height="16" rx="2" fill="#9B59B6" />
      <Rect x="30" y="60" width="70" height="80" rx="4" fill="#fff" stroke="#D7BDE2" strokeWidth="2" />
      <Rect x="120" y="60" width="70" height="80" rx="4" fill="#fff" stroke="#D7BDE2" strokeWidth="2" />
      <Rect x="210" y="60" width="70" height="80" rx="4" fill="#fff" stroke="#D7BDE2" strokeWidth="2" />
      <Rect x="40" y="75" width="20" height="30" rx="2" fill="#E17055" opacity="0.5" />
      <Rect x="130" y="75" width="20" height="30" rx="2" fill="#5B8DEF" opacity="0.5" />
    </Svg>
  );
}

const BACKGROUNDS = {
  sitting: SittingBackground,
  kitchen: KitchenBackground,
  street: StreetBackground,
  store: StoreBackground,
};

const CAPTIONS: Record<LearningScene['setting'], { idle: string; presenting: string }> = {
  sitting: { idle: 'Prepárate para aprender', presenting: 'Te muestra un objeto...' },
  kitchen: { idle: 'Bienvenido a la cocina', presenting: 'Te enseña algo de cocina...' },
  street: { idle: 'Sal a la calle', presenting: 'Señala algo en la calle...' },
  store: { idle: 'Entra a la tienda', presenting: 'Te muestra un artículo...' },
};

const SHIRT_COLORS: Record<LearningScene['setting'], string> = {
  sitting: '#5B8DEF',
  kitchen: '#E17055',
  street: '#6B8F3C',
  store: '#9B59B6',
};

export function PresenterScene({ imageUrl, isPresenting, setting }: PresenterSceneProps) {
  const handLift = useSharedValue(0);
  const objectScale = useSharedValue(0);
  const objectOpacity = useSharedValue(0);

  const Background = BACKGROUNDS[setting];
  const captions = CAPTIONS[setting];
  const isStanding = setting === 'street' || setting === 'store';

  useEffect(() => {
    if (isPresenting && imageUrl) {
      handLift.value = withTiming(-12, { duration: 400 });
      objectScale.value = withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1.12, { duration: 350 }),
        withTiming(1, { duration: 150 }),
      );
      objectOpacity.value = withTiming(1, { duration: 300 });
    } else {
      handLift.value = withTiming(0, { duration: 300 });
      objectScale.value = withTiming(0, { duration: 200 });
      objectOpacity.value = withTiming(0, { duration: 200 });
    }
  }, [isPresenting, imageUrl, handLift, objectScale, objectOpacity]);

  useEffect(() => {
    if (isPresenting) {
      handLift.value = withRepeat(
        withSequence(withTiming(-16, { duration: 700 }), withTiming(-8, { duration: 700 })),
        -1,
        true,
      );
    }
  }, [isPresenting, handLift]);

  const objectStyle = useAnimatedStyle(() => ({
    opacity: objectOpacity.value,
    transform: [{ translateY: handLift.value }, { scale: objectScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.room}>
        <View style={StyleSheet.absoluteFill}>
          <Background />
        </View>
        <View style={[styles.seatingArea, isStanding && styles.standingArea]}>
          {!isStanding ? (
            <View style={styles.chair}>
              <ChairFigure />
            </View>
          ) : null}
          <View style={styles.personArea}>
            <PersonFigure shirtColor={SHIRT_COLORS[setting]} />
            <Animated.View style={[styles.objectSlot, objectStyle]}>
              {imageUrl ? (
                <View style={styles.objectBubble}>
                  <VocabularyPhoto uri={imageUrl} width={64} height={64} borderRadius={10} />
                </View>
              ) : null}
            </Animated.View>
          </View>
        </View>
      </View>
      <ThemedText style={styles.caption}>
        {isPresenting ? captions.presenting : captions.idle}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
  },
  room: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  seatingArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 12,
    gap: 4,
  },
  standingArea: {
    paddingBottom: 20,
  },
  chair: {
    marginBottom: 18,
  },
  personArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    position: 'relative',
  },
  objectSlot: {
    position: 'absolute',
    right: -20,
    top: 10,
  },
  objectBubble: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#E8F4F8',
  },
  caption: {
    fontSize: 14,
    opacity: 0.65,
  },
});
