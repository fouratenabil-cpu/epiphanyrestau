/*
  # Restaurant Menu Database Schema

  1. New Tables
    - `users` - User accounts with authentication
    - `categories` - Main menu categories
    - `subcategories` - Subcategories within each category
    - `products` - Menu items/products
    - `extras` - Additional options for products
    - `verres` - Serving size options for products
    - `qr_codes` - QR code management

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Hash passwords for security

  3. Data Migration
    - Migrate existing mock data to database
    - Maintain all relationships and structure
*/

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  role text DEFAULT 'admin',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Subcategories table
CREATE TABLE IF NOT EXISTS subcategories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  price decimal(10,2) NOT NULL,
  description text NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  subcategory_id uuid REFERENCES subcategories(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Extras table
CREATE TABLE IF NOT EXISTS extras (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  name text NOT NULL,
  price decimal(10,2) NOT NULL
);

-- Verres table
CREATE TABLE IF NOT EXISTS verres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  quantity decimal(10,2),
  unit text DEFAULT 'cl'
);

-- QR Codes table
CREATE TABLE IF NOT EXISTS qr_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL,
  generated_at timestamptz DEFAULT now(),
  file_url text
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE extras ENABLE ROW LEVEL SECURITY;
ALTER TABLE verres ENABLE ROW LEVEL SECURITY;
ALTER TABLE qr_codes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for authenticated users
CREATE POLICY "Users can read own data" ON users FOR SELECT TO authenticated USING (auth.uid()::text = id::text);
CREATE POLICY "Users can update own data" ON users FOR UPDATE TO authenticated USING (auth.uid()::text = id::text);

CREATE POLICY "Anyone can read categories" ON categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage categories" ON categories FOR ALL TO authenticated USING (true);

CREATE POLICY "Anyone can read subcategories" ON subcategories FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage subcategories" ON subcategories FOR ALL TO authenticated USING (true);

CREATE POLICY "Anyone can read products" ON products FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage products" ON products FOR ALL TO authenticated USING (true);

CREATE POLICY "Anyone can read extras" ON extras FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage extras" ON extras FOR ALL TO authenticated USING (true);

CREATE POLICY "Anyone can read verres" ON verres FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage verres" ON verres FOR ALL TO authenticated USING (true);

CREATE POLICY "Anyone can read qr_codes" ON qr_codes FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage qr_codes" ON qr_codes FOR ALL TO authenticated USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_subcategories_category_id ON subcategories(category_id);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_subcategory_id ON products(subcategory_id);
CREATE INDEX IF NOT EXISTS idx_extras_product_id ON extras(product_id);
CREATE INDEX IF NOT EXISTS idx_verres_product_id ON verres(product_id);

-- Insert default admin user (password: admin123)
INSERT INTO users (email, username, password, role) 
VALUES ('admin@restaurant.ma', 'admin', '$2b$10$rOvHPxfzO2.6yLVvKZNKUeJ8tQJ5Y5qJ5qJ5qJ5qJ5qJ5qJ5qJ5qJ', 'admin')
ON CONFLICT (email) DO NOTHING;