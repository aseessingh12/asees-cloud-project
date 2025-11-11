/*
  # Mobile11 E-commerce Database Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key) - Unique product identifier
      - `name` (text) - Product name
      - `brand` (text) - Phone brand (iPhone/Samsung)
      - `type` (text) - Case type (Silicone/Leather/Clear/etc)
      - `color` (text) - Case color
      - `price` (numeric) - Product price
      - `image_url` (text) - Product image URL
      - `description` (text) - Product description
      - `stock` (integer) - Available quantity
      - `featured` (boolean) - Whether product is featured
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
    
    - `admin_users`
      - `id` (uuid, primary key) - Links to auth.users
      - `email` (text) - Admin email
      - `created_at` (timestamptz) - Creation timestamp

  2. Security
    - Enable RLS on both tables
    - Products: Public read access, admin-only write access
    - Admin users: Admin-only access
    
  3. Important Notes
    - Products table supports filtering by brand, type, and color
    - Indexes added for frequently queried columns
    - Default values ensure data consistency
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL CHECK (brand IN ('iPhone', 'Samsung')),
  type text NOT NULL,
  color text NOT NULL,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL,
  description text DEFAULT '',
  stock integer DEFAULT 0 CHECK (stock >= 0),
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_type ON products(type);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can view admin users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

INSERT INTO products (name, brand, type, color, price, image_url, description, stock, featured) VALUES
('Premium Leather Case', 'iPhone', 'Leather', 'Black', 49.99, 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800', 'Handcrafted leather case with card slots', 50, true),
('Slim Clear Case', 'iPhone', 'Clear', 'Transparent', 29.99, 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ultra-thin transparent protection', 100, true),
('Silicone Comfort Case', 'iPhone', 'Silicone', 'Blue', 39.99, 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg?auto=compress&cs=tinysrgb&w=800', 'Soft-touch silicone with microfiber lining', 75, true),
('Rugged Armor Case', 'Samsung', 'Rugged', 'Graphite', 44.99, 'https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg?auto=compress&cs=tinysrgb&w=800', 'Military-grade drop protection', 60, true),
('Eco-Friendly Bamboo Case', 'iPhone', 'Wood', 'Natural', 54.99, 'https://images.pexels.com/photos/1294/smartphone-technology-mockup-app.jpg?auto=compress&cs=tinysrgb&w=800', 'Sustainable bamboo with sleek finish', 40, false),
('Magnetic Wallet Case', 'Samsung', 'Leather', 'Brown', 59.99, 'https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg?auto=compress&cs=tinysrgb&w=800', 'Premium leather with MagSafe support', 35, true),
('Slim Fabric Case', 'Samsung', 'Fabric', 'Gray', 34.99, 'https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&w=800', 'Soft fabric texture with grippy finish', 80, false),
('Crystal Clear Case', 'Samsung', 'Clear', 'Transparent', 27.99, 'https://images.pexels.com/photos/2643698/pexels-photo-2643698.jpeg?auto=compress&cs=tinysrgb&w=800', 'Anti-yellowing clear protection', 90, false);