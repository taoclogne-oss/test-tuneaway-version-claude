-- =====================================================================
-- Tuneaway — Cœurs sur les avis de la Communauté (09/12/2026)
-- « ♥ » = « j'ai aimé ton avis » (la personne reçoit le cœur) ; « ⊕ » reste « ajouter le son à mes coups de cœur » (sur le téléphone).
-- À coller en entier dans Supabase › SQL Editor › « New query », puis « Run ».
-- Se relance sans danger : aucune donnée n'est effacée.
-- Un cœur par personne et par avis ; on ne peut donner ou retirer que SES cœurs ; tout le monde voit le nombre.
-- =====================================================================
begin;

create table if not exists public.pub_likes (
  review_id uuid not null references public.pub_reviews (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (review_id, user_id)
);
create index if not exists pub_likes_user on public.pub_likes (user_id);

alter table public.pub_likes enable row level security;

drop policy if exists "pub likes read" on public.pub_likes;
create policy "pub likes read" on public.pub_likes for select to anon, authenticated using (true);
drop policy if exists "pub likes insert own" on public.pub_likes;
create policy "pub likes insert own" on public.pub_likes for insert to authenticated
  with check ((select auth.uid()) = user_id
    and exists (select 1 from public.pub_reviews r where r.id = review_id and not r.hidden and r.user_id <> (select auth.uid())));
drop policy if exists "pub likes delete own" on public.pub_likes;
create policy "pub likes delete own" on public.pub_likes for delete to authenticated using ((select auth.uid()) = user_id);

grant select on table public.pub_likes to anon, authenticated;
grant insert (review_id, user_id), delete on table public.pub_likes to authenticated;

commit;
