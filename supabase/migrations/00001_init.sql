-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  is_creator boolean default false
);

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create a table for prompts
create table prompts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text,
  price numeric not null,
  ai_model text not null,
  content text not null, -- Em produção, você pode querer ocultar este campo de quem não comprou
  creator_id uuid references public.profiles(id) on delete cascade not null
);

-- Set up RLS for prompts
alter table prompts enable row level security;

create policy "Prompts are viewable by everyone." on prompts
  for select using (true);

create policy "Creators can insert their own prompts" on prompts
  for insert with check (auth.uid() = creator_id);

create policy "Creators can update their own prompts" on prompts
  for update using (auth.uid() = creator_id);

create policy "Creators can delete their own prompts" on prompts
  for delete using (auth.uid() = creator_id);
