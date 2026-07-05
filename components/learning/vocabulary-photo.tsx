import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useState } from 'react';

type VocabularyPhotoProps = {
  uri: string;
  width?: number;
  height?: number;
  borderRadius?: number;
};

export function VocabularyPhoto({
  uri,
  width = 120,
  height = 120,
  borderRadius = 12,
}: VocabularyPhotoProps) {
  const [loading, setLoading] = useState(true);

  return (
    <View style={[styles.frame, { width, height, borderRadius }]}>
      {loading ? (
        <View style={[styles.loader, { width, height, borderRadius }]}>
          <ActivityIndicator color="#0a7ea4" />
        </View>
      ) : null}
      <Image
        source={{ uri }}
        style={{ width, height, borderRadius }}
        contentFit="cover"
        transition={200}
        onLoadEnd={() => setLoading(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: '#E8F4F8',
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F4F8',
    zIndex: 1,
  },
});
