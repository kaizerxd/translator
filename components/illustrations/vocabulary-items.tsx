import { VocabularyPhoto } from '@/components/learning/vocabulary-photo';
import { SCENES } from '@/data/scenes';

const imageByItemId = Object.fromEntries(
  SCENES.flatMap((scene) => scene.items.map((item) => [item.id, item.imageUrl])),
);

type VocabularyIllustrationProps = {
  id: string;
  width?: number;
  height?: number;
  borderRadius?: number;
};

/** Compat: maps old illustration id → photo URL */
export function VocabularyIllustration({
  id,
  width = 120,
  height = 120,
  borderRadius = 12,
}: VocabularyIllustrationProps) {
  const uri = imageByItemId[id];
  if (!uri) return null;
  return <VocabularyPhoto uri={uri} width={width} height={height} borderRadius={borderRadius} />;
}

export { VocabularyPhoto };
