-- Profiles, comments, Row Level Security and explicit API grants
-- (project created with "Automatically expose new tables" disabled)

-- 1. Public profile for every user (display name shown on comments)
create table public.profiles (
                                 id uuid primary key references auth.users(id) on delete cascade,
                                 display_name text not null check (char_length(display_name) between 1 and 40),
                                 created_at timestamptz not null default now()
);

-- Create a profile automatically when someone registers
create function public.handle_new_user()
    returns trigger
    language plpgsql
security definer set search_path = ''
as $$
begin
insert into public.profiles (id, display_name)
values (
           new.id,
           left(coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
           split_part(new.email, '@', 1)), 40)
       );
return new;
end;
$$;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- 2. Comments: each one linked to a recipe photo and to its author
create table public.comments (
                                 id bigint generated always as identity primary key,
                                 recipe_id int not null check (recipe_id > 0),
                                 user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
                                 body text not null check (char_length(trim(body)) between 1 and 500),
                                 created_at timestamptz not null default now()
);

create index comments_recipe_idx on public.comments (recipe_id, created_at desc);

-- 3. Row Level Security: the database itself enforces the rules
alter table public.profiles enable row level security;
alter table public.comments enable row level security;

create policy "Profiles are visible to everyone"
  on public.profiles for select to anon, authenticated using (true);

create policy "Users can update their own profile"
  on public.profiles for update to authenticated
                                    using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Comments are visible to everyone"
  on public.comments for select to anon, authenticated using (true);

create policy "Logged-in users can add comments as themselves"
  on public.comments for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own comments"
  on public.comments for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 4. Explicit API access: users may only send recipe_id and body,
--    user_id is always filled in by the database from the session
grant select on public.profiles to anon, authenticated;
grant update (display_name) on public.profiles to authenticated;

grant select on public.comments to anon, authenticated;
grant insert (recipe_id, body) on public.comments to authenticated;
grant delete on public.comments to authenticated;