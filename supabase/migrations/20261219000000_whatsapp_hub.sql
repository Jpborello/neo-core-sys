-- Central de WhatsApp oficial de Neo Core Sys: qué clientes hay y qué número conectó cada uno.
-- Solo la usa el servidor con la clave de servicio; nadie la lee desde el navegador.

create table if not exists public.wa_clients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  -- Parte secreta del link de conexión que se le manda al cliente.
  connect_key text not null unique default encode(gen_random_bytes(18), 'hex'),
  -- Dirección de la tienda que recibe el número conectado (firmado con handoff_secret).
  handoff_url text not null,
  handoff_secret text not null default encode(gen_random_bytes(32), 'hex'),
  -- Dirección de la tienda que recibe los avisos de Meta, si llegan a la central.
  webhook_url text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.wa_connections (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id) on delete cascade,
  waba_id text not null,
  phone_number_id text not null unique,
  display_phone text,
  verified_name text,
  token_enc text not null,
  -- ok: la tienda recibió el número; error: Meta conectó pero la tienda no lo pudo guardar.
  status text not null default 'ok' check (status in ('ok', 'error')),
  last_error text,
  connected_at timestamptz not null default now()
);

create index if not exists wa_connections_waba_idx on public.wa_connections (waba_id);
create index if not exists wa_connections_client_idx on public.wa_connections (client_id);

alter table public.wa_clients enable row level security;
alter table public.wa_connections enable row level security;
-- Sin políticas: con RLS prendido y sin reglas, solo la clave de servicio puede leer y escribir.
