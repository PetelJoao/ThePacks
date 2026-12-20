-- 1. Modificar a tabela profiles
ALTER TABLE profiles ADD COLUMN role text CHECK (role IN ('buyer', 'seller', 'admin'));

-- 2. Criar a tabela buyer_profiles
CREATE TABLE buyer_profiles (
  id uuid references public.profiles(id) on delete cascade not null primary key,
  professional_area text,
  objective text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ativar RLS para buyer_profiles
ALTER TABLE buyer_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own buyer profile" ON buyer_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own buyer profile" ON buyer_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own buyer profile" ON buyer_profiles
  FOR UPDATE USING (auth.uid() = id);


-- 3. Criar a tabela seller_profiles
CREATE TABLE seller_profiles (
  id uuid references public.profiles(id) on delete cascade not null primary key,
  brand_name text,
  niche text,
  ai_experience integer,
  portfolio_link text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ativar RLS para seller_profiles
ALTER TABLE seller_profiles ENABLE ROW LEVEL SECURITY;

-- Sellers podem ser vistos publicamente no site para páginas de criador
CREATE POLICY "Seller profiles are viewable by everyone" ON seller_profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own seller profile" ON seller_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own seller profile" ON seller_profiles
  FOR UPDATE USING (auth.uid() = id);
