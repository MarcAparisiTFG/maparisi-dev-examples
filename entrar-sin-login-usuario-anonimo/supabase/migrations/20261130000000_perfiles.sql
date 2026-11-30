-- Cada usuario (anónimo o con correo) tiene un perfil. La fila es suya si su id es el del token.
create table public.perfiles (
  id     uuid primary key default auth.uid() references auth.users on delete cascade,
  nombre text not null
);
alter table public.perfiles enable row level security;

create policy perfiles_ver     on public.perfiles for select to authenticated using (id = auth.uid());
create policy perfiles_crear   on public.perfiles for insert to authenticated with check (id = auth.uid());
create policy perfiles_cambiar on public.perfiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy perfiles_borrar  on public.perfiles for delete to authenticated using (id = auth.uid());

-- La parte que cuesta dinero (en una app de verdad, una llamada a una IA). Aquí solo se cuenta y se limita.
create table public.peticiones_ia (
  usuario uuid not null default auth.uid() references auth.users on delete cascade,
  hora    timestamptz not null default now()
);
alter table public.peticiones_ia enable row level security;

create function public.pedir_ia(texto text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  usadas int;
begin
  select count(*) into usadas from public.peticiones_ia
   where usuario = auth.uid() and hora > now() - interval '1 hour';
  if usadas >= 100 then
    raise exception 'Límite de peticiones: 100 por hora' using errcode = 'P0001';
  end if;
  insert into public.peticiones_ia (usuario) values (auth.uid());
  return 'resumen de ' || length(texto) || ' caracteres';  -- aquí iría la llamada a la IA
end $$;
revoke all on function public.pedir_ia(text) from public, anon;
grant execute on function public.pedir_ia(text) to authenticated;
