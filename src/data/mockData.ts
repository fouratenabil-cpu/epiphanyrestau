import { Category, Subcategory, Product, User, QRCode } from '../types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Boissons Alcoolisées',
    imageUrl: 'https://images.pexels.com/photos/1304540/pexels-photo-1304540.jpeg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'Happy Hour Promotion',
    imageUrl: 'https://images.pexels.com/photos/1267322/pexels-photo-1267322.jpeg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    name: 'Manger',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockSubcategories: Subcategory[] = [
  { id: '1', categoryId: '1', name: 'Vins', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', categoryId: '1', name: 'Bières', createdAt: new Date(), updatedAt: new Date() },
  { id: '3', categoryId: '1', name: 'Cocktails', createdAt: new Date(), updatedAt: new Date() },
  { id: '4', categoryId: '2', name: 'Boissons Spéciales', createdAt: new Date(), updatedAt: new Date() },
  { id: '5', categoryId: '2', name: 'Snacks Promotion', createdAt: new Date(), updatedAt: new Date() },
  { id: '6', categoryId: '3', name: 'Entrées', createdAt: new Date(), updatedAt: new Date() },
  { id: '7', categoryId: '3', name: 'Plats Principaux', createdAt: new Date(), updatedAt: new Date() },
  { id: '8', categoryId: '3', name: 'Desserts', createdAt: new Date(), updatedAt: new Date() }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Vin Rouge Bordeaux',
    imageUrl: 'https://images.pexels.com/photos/1649330/pexels-photo-1649330.jpeg',
    price: 180,
    description: 'Un excellent vin rouge de Bordeaux avec des notes de fruits rouges et une finition élégante.',
    categoryId: '1',
    subcategoryId: '1',
    extras: [
      { id: '1', productId: '1', name: 'Aération 30min', price: 25 },
      { id: '2', productId: '1', name: 'Service en carafe', price: 15 }
    ],
    verres: [
      { id: '1', productId: '1', name: 'Verre standard', price: 45, quantity: 15, unit: 'cl' },
      { id: '2', productId: '1', name: 'Demi-bouteille', price: 95, quantity: 37.5, unit: 'cl' }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'Bière Artisanale IPA',
    imageUrl: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg',
    price: 45,
    description: 'Bière IPA artisanale aux houblons aromatiques, brassée localement avec passion.',
    categoryId: '1',
    subcategoryId: '2',
    extras: [
      { id: '3', productId: '2', name: 'Service glacé', price: 5 }
    ],
    verres: [
      { id: '3', productId: '2', name: 'Demi', price: 25, quantity: 25, unit: 'cl' },
      { id: '4', productId: '2', name: 'Pinte', price: 45, quantity: 50, unit: 'cl' }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    title: 'Mojito Classique',
    imageUrl: 'https://images.pexels.com/photos/1304540/pexels-photo-1304540.jpeg',
    price: 65,
    description: 'Cocktail rafraîchissant au rhum blanc, menthe fraîche, citron vert et eau gazeuse.',
    categoryId: '1',
    subcategoryId: '3',
    extras: [
      { id: '4', productId: '3', name: 'Double rhum', price: 20 },
      { id: '5', productId: '3', name: 'Menthe supplémentaire', price: 10 }
    ],
    verres: [
      { id: '5', productId: '3', name: 'Verre standard', price: 65, quantity: 30, unit: 'cl' }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    title: '2 Cocktails + Tapas',
    imageUrl: 'https://images.pexels.com/photos/1267322/pexels-photo-1267322.jpeg',
    price: 120,
    description: 'Offre spéciale Happy Hour : 2 cocktails de votre choix accompagnés d\'une assiette de tapas variés.',
    categoryId: '2',
    subcategoryId: '4',
    extras: [
      { id: '6', productId: '4', name: 'Tapas supplémentaires', price: 30 }
    ],
    verres: [],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '5',
    title: 'Salade César Gourmande',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    price: 85,
    description: 'Salade fraîche avec poulet grillé, parmesan, croûtons maison et sauce César authentique.',
    categoryId: '3',
    subcategoryId: '6',
    extras: [
      { id: '7', productId: '5', name: 'Avocat en supplément', price: 15 },
      { id: '8', productId: '5', name: 'Double poulet', price: 25 }
    ],
    verres: [],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '6',
    title: 'Tagine Agneau aux Pruneaux',
    imageUrl: 'https://images.pexels.com/photos/1640776/pexels-photo-1640776.jpeg',
    price: 140,
    description: 'Tagine traditionnel d\'agneau aux pruneaux, amandes et épices marocaines, servi avec couscous.',
    categoryId: '3',
    subcategoryId: '7',
    extras: [
      { id: '9', productId: '6', name: 'Couscous supplémentaire', price: 20 },
      { id: '10', productId: '6', name: 'Pain traditionnel', price: 10 }
    ],
    verres: [],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@restaurant.ma',
    username: 'admin',
    password: 'admin123', // En production, ce sera hashé
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockQRCodes: QRCode[] = [
  {
    id: '1',
    url: window.location.origin,
    generatedAt: new Date(),
    fileUrl: ''
  }
];