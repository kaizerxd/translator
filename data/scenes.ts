import { LearningScene } from '@/types/scene';

const photo = (id: string, size = 400) =>
  `https://images.unsplash.com/${id}?w=${size}&h=${size}&fit=crop&q=80`;

export const SCENES: LearningScene[] = [
  {
    id: 'showing-objects',
    title: 'Mostrando objetos',
    description: 'Objetos cotidianos con fotos reales.',
    setting: 'sitting',
    items: [
      {
        id: 'book',
        word: 'Book',
        translation: 'Libro',
        imageUrl: photo('photo-1544947950-fa07a98da237'),
        hint: 'Something you read',
      },
      {
        id: 'apple',
        word: 'Apple',
        translation: 'Manzana',
        imageUrl: photo('photo-1560806887-1e4cd0b6cbd6'),
        hint: 'A red or green fruit',
      },
      {
        id: 'cup',
        word: 'Cup',
        translation: 'Taza',
        imageUrl: photo('photo-1514228746837-9b075259d0ab'),
        hint: 'You drink from it',
      },
      {
        id: 'phone',
        word: 'Phone',
        translation: 'Teléfono',
        imageUrl: photo('photo-1511707171634-5f897ff02aa9'),
        hint: 'You call and text with it',
      },
      {
        id: 'keys',
        word: 'Keys',
        translation: 'Llaves',
        imageUrl: photo('photo-1582139329536-e7284fece509'),
        hint: 'They open doors',
      },
    ],
  },
  {
    id: 'fruits',
    title: 'Frutas en la mesa',
    description: 'Frutas frescas con fotografías reales.',
    setting: 'sitting',
    items: [
      {
        id: 'banana',
        word: 'Banana',
        translation: 'Plátano',
        imageUrl: photo('photo-1571771894821-ce9b6c228774'),
        hint: 'Long and yellow',
      },
      {
        id: 'orange',
        word: 'Orange',
        translation: 'Naranja',
        imageUrl: photo('photo-1547514704-5ce985523962'),
        hint: 'Round and citrus',
      },
      {
        id: 'grapes',
        word: 'Grapes',
        translation: 'Uvas',
        imageUrl: photo('photo-1537640538966-79f369143eb0'),
        hint: 'Small and in bunches',
      },
      {
        id: 'strawberry',
        word: 'Strawberry',
        translation: 'Fresa',
        imageUrl: photo('photo-1464967766083-520ec683daa0'),
        hint: 'Red with seeds outside',
      },
    ],
  },
  {
    id: 'kitchen',
    title: 'En la cocina',
    description: 'Vocabulario de cocina con fotos reales.',
    setting: 'kitchen',
    items: [
      {
        id: 'bread',
        word: 'Bread',
        translation: 'Pan',
        imageUrl: photo('photo-1509440145776-38a0d0a57336'),
        hint: 'You make sandwiches with it',
      },
      {
        id: 'egg',
        word: 'Egg',
        translation: 'Huevo',
        imageUrl: photo('photo-1582722870445-32f416bf3641'),
        hint: 'Chickens lay them',
      },
      {
        id: 'milk',
        word: 'Milk',
        translation: 'Leche',
        imageUrl: photo('photo-1563636619-e9143da0453f'),
        hint: 'White drink from cows',
      },
      {
        id: 'knife',
        word: 'Knife',
        translation: 'Cuchillo',
        imageUrl: photo('photo-1593618998160-e34014bb4751'),
        hint: 'You cut food with it',
      },
      {
        id: 'plate',
        word: 'Plate',
        translation: 'Plato',
        imageUrl: photo('photo-1578748496786-e860587a7930'),
        hint: 'You put food on it',
      },
    ],
  },
  {
    id: 'street',
    title: 'En la calle',
    description: 'Cosas que ves en la ciudad, en fotos reales.',
    setting: 'street',
    items: [
      {
        id: 'car',
        word: 'Car',
        translation: 'Coche',
        imageUrl: photo('photo-1494976388531-d1058499161c'),
        hint: 'A vehicle with four wheels',
      },
      {
        id: 'bus',
        word: 'Bus',
        translation: 'Autobús',
        imageUrl: photo('photo-1544627667-955f98b93ff6'),
        hint: 'A big public vehicle',
      },
      {
        id: 'tree',
        word: 'Tree',
        translation: 'Árbol',
        imageUrl: photo('photo-1513836279014-a89f7a76ae86'),
        hint: 'Tall plant with leaves',
      },
      {
        id: 'bicycle',
        word: 'Bicycle',
        translation: 'Bicicleta',
        imageUrl: photo('photo-1485965120188-e8f994563282'),
        hint: 'Two wheels, you pedal',
      },
      {
        id: 'traffic-light',
        word: 'Traffic light',
        translation: 'Semáforo',
        imageUrl: photo('photo-1610638225995-aa38b5631d08'),
        hint: 'Red, yellow, green lights',
      },
    ],
  },
  {
    id: 'store',
    title: 'En la tienda',
    description: 'Artículos de tienda con fotografías reales.',
    setting: 'store',
    items: [
      {
        id: 'bag',
        word: 'Bag',
        translation: 'Bolsa',
        imageUrl: photo('photo-1590874103328-eac38a683ce9'),
        hint: 'You carry things in it',
      },
      {
        id: 'shirt',
        word: 'Shirt',
        translation: 'Camisa',
        imageUrl: photo('photo-1521572163474-6864f9cf17ab'),
        hint: 'Clothing for your upper body',
      },
      {
        id: 'basket',
        word: 'Basket',
        translation: 'Cesta',
        imageUrl: photo('photo-1585515652630-8784988bab30'),
        hint: 'Used for shopping',
      },
      {
        id: 'money',
        word: 'Money',
        translation: 'Dinero',
        imageUrl: photo('photo-1554224155-6726b3ff858f'),
        hint: 'You pay with it',
      },
      {
        id: 'hat',
        word: 'Hat',
        translation: 'Sombrero',
        imageUrl: photo('photo-1521369909023-6a0db40e794a'),
        hint: 'You wear it on your head',
      },
    ],
  },
];

export function getSceneById(id: string): LearningScene | undefined {
  return SCENES.find((scene) => scene.id === id);
}

export const SCENE_SETTINGS: Record<LearningScene['setting'], { label: string; color: string }> = {
  sitting: { label: 'Sala', color: '#0a7ea4' },
  kitchen: { label: 'Cocina', color: '#E17055' },
  street: { label: 'Calle', color: '#6B8F3C' },
  store: { label: 'Tienda', color: '#9B59B6' },
};
