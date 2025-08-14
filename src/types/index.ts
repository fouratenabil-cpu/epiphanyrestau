export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Extra {
  id: string;
  productId: string;
  name: string;
  price: number;
}

export interface Verre {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity?: number;
  unit: string;
}

export interface Product {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  description: string;
  categoryId: string;
  subcategoryId: string;
  extras: Extra[];
  verres: Verre[];
  createdAt: Date;
  updatedAt: Date;
}

export interface QRCode {
  id: string;
  url: string;
  generatedAt: Date;
  fileUrl?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}