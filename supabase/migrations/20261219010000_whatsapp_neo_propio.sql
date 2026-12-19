-- WhatsApp propio de Neo Core Sys: un cliente de la central sin tienda (sin direcciones),
-- que atiende el asistente de la central, y el historial de sus charlas.

alter table public.wa_clients alter column handoff_url drop not null;
alter table public.wa_clients alter column webhook_url drop not null;

create table if not exists public.wa_messages (
  id bigint generated always as identity primary key,
  phone_number_id text not null,
  chat text not null,
  role text not null check (role in ('user', 'assistant', 'human')),
  content text not null,
  wa_id text unique,
  created_at timestamptz not null default now()
);

create index if not exists wa_messages_chat_idx on public.wa_messages (phone_number_id, chat, created_at desc);

alter table public.wa_messages enable row level security;

insert into public.wa_clients (slug, name, handoff_url, webhook_url)
values ('neo-core-sys', 'Neo Core Sys', null, null)
on conflict (slug) do nothing;

select slug, connect_key from public.wa_clients where slug = 'neo-core-sys';
