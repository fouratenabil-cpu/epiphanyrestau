import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface DatabaseUser {
  id: string;
  email: string;
  username: string;
  password: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseCategory {
  id: string;
  name: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseSubcategory {
  id: string;
  category_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseProduct {
  id: string;
  title: string;
  image_url: string;
  price: number;
  description: string;
  category_id: string;
  subcategory_id: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseExtra {
  id: string;
  product_id: string;
  name: string;
  price: number;
}

export interface DatabaseVerre {
  id: string;
  product_id: string;
  name: string;
  price: number;
  quantity?: number;
  unit: string;
}

export interface DatabaseQRCode {
  id: string;
  url: string;
  generated_at: string;
  file_url?: string;
}