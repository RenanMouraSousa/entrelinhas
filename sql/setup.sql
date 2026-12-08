-- Entre Linhas: rode tudo no Supabase (SQL Editor > New query > Run)

-- 1) Perfis dos colunistas (nome e cargo que aparecem nas matérias)
create table if not exists public.perfis (
  id         uuid primary key references auth.users(id) on delete cascade,
  nome       text not null,
  cargo      text not null default 'Colunista',
  created_at timestamptz not null default now()
);

-- cria o perfil automaticamente quando um usuário é cadastrado
create or replace function public.criar_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.criar_perfil();

-- perfis de usuários que já existiam
insert into public.perfis (id, nome)
select id, split_part(email, '@', 1) from auth.users
on conflict (id) do nothing;

-- 2) Matérias
create table if not exists public.materias (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  titulo        text not null,
  categoria     text not null default 'Geral',
  resumo        text,
  conteudo      text not null,
  imagem_url    text,
  tempo_leitura int  not null default 5,
  status        text not null default 'publicado' check (status in ('rascunho', 'publicado')),
  autor_id      uuid not null default auth.uid() references public.perfis(id) on delete cascade
);

-- 3) Assinantes da newsletter
create table if not exists public.assinantes (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email      text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);

-- 4) Segurança (RLS)
alter table public.perfis     enable row level security;
alter table public.materias   enable row level security;
alter table public.assinantes enable row level security;

drop policy if exists "perfis: leitura publica" on public.perfis;
create policy "perfis: leitura publica" on public.perfis for select to anon, authenticated using (true);
drop policy if exists "perfis: criar o proprio" on public.perfis;
create policy "perfis: criar o proprio" on public.perfis for insert to authenticated with check (auth.uid() = id);
drop policy if exists "perfis: editar o proprio" on public.perfis;
create policy "perfis: editar o proprio" on public.perfis for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "materias: leitura" on public.materias;
create policy "materias: leitura" on public.materias for select to anon, authenticated
  using (status = 'publicado' or autor_id = auth.uid());
drop policy if exists "materias: inserir as proprias" on public.materias;
create policy "materias: inserir as proprias" on public.materias for insert to authenticated with check (autor_id = auth.uid());
drop policy if exists "materias: editar as proprias" on public.materias;
create policy "materias: editar as proprias" on public.materias for update to authenticated
  using (autor_id = auth.uid()) with check (autor_id = auth.uid());
drop policy if exists "materias: apagar as proprias" on public.materias;
create policy "materias: apagar as proprias" on public.materias for delete to authenticated using (autor_id = auth.uid());

drop policy if exists "assinantes: qualquer um assina" on public.assinantes;
create policy "assinantes: qualquer um assina" on public.assinantes for insert to anon, authenticated with check (true);

-- 5) Permissões de acesso pela API
grant select on public.perfis   to anon, authenticated;
grant insert, update on public.perfis to authenticated;
grant select on public.materias to anon, authenticated;
grant insert, update, delete on public.materias to authenticated;
grant insert on public.assinantes to anon, authenticated;
