-- Solo servidor. Sin altas, cambios de conexión ni precios predeterminados.
create table public.company_users (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','agent','viewer')),
  unique (client_id, user_id),
  created_at timestamptz not null default now()
);
alter table public.company_users enable row level security;
revoke all on public.company_users from public, anon, authenticated, service_role;
grant select, insert, update on public.company_users to service_role;

create table public.ai_assistants (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  name text not null,
  instructions text not null,
  model text,
  enabled boolean not null default false,
  unique (client_id, id),
  created_at timestamptz not null default now()
);
alter table public.ai_assistants enable row level security;
revoke all on public.ai_assistants from public, anon, authenticated, service_role;
grant select, insert, update on public.ai_assistants to service_role;

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  phone_number_id text not null,
  chat text not null,
  assistant_id uuid,
  paused_until timestamptz,
  status text not null default 'open' check (status in ('open','human','closed')),
  unique (client_id, phone_number_id, chat),
  foreign key (client_id, assistant_id) references public.ai_assistants(client_id, id),
  created_at timestamptz not null default now()
);
alter table public.conversations enable row level security;
revoke all on public.conversations from public, anon, authenticated, service_role;
grant select, insert, update on public.conversations to service_role;

create table public.knowledge_base (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  title text not null,
  content text not null,
  enabled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.knowledge_base enable row level security;
revoke all on public.knowledge_base from public, anon, authenticated, service_role;
grant select, insert, update on public.knowledge_base to service_role;

create table public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  request_id text not null,
  model text not null,
  input_tokens integer not null check (input_tokens >= 0),
  output_tokens integer not null check (output_tokens >= 0),
  cost_usd numeric(18,9) check (cost_usd >= 0),
  unique (client_id, request_id),
  created_at timestamptz not null default now()
);
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from public, anon, authenticated, service_role;
grant select, insert on public.ai_usage to service_role;

create table public.plans (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  monthly_price_ars numeric(14,2) not null check (monthly_price_ars >= 0),
  monthly_message_limit integer check (monthly_message_limit >= 0),
  active boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.plans enable row level security;
revoke all on public.plans from public, anon, authenticated, service_role;
grant select, insert, update on public.plans to service_role;

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  plan_id uuid not null references public.plans(id),
  status text not null default 'pending' check (status in ('pending','trial','active','paused','cancelled')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz check (ends_at > starts_at),
  created_at timestamptz not null default now()
);
alter table public.subscriptions enable row level security;
revoke all on public.subscriptions from public, anon, authenticated, service_role;
grant select, insert, update on public.subscriptions to service_role;

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.wa_clients(id),
  actor_id uuid,
  action text not null,
  resource_id text,
  created_at timestamptz not null default now()
);
alter table public.audit_logs enable row level security;
revoke all on public.audit_logs from public, anon, authenticated, service_role;
grant select, insert on public.audit_logs to service_role;

create index company_users_user_idx on public.company_users(user_id);
create index conversations_assistant_idx on public.conversations(client_id, assistant_id);
create index knowledge_base_client_idx on public.knowledge_base(client_id);
create index ai_usage_period_idx on public.ai_usage(client_id, created_at);
create index subscriptions_plan_idx on public.subscriptions(plan_id);
create index subscriptions_client_idx on public.subscriptions(client_id);
create unique index subscriptions_live_idx on public.subscriptions(client_id)
  where status in ('active','trial');
create index audit_logs_client_idx on public.audit_logs(client_id, created_at);
