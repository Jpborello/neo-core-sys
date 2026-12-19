-- Una tienda por empresa. Los secretos y destinos solo viven en el servidor.
create table public.company_integrations (
  client_id uuid not null references public.wa_clients(id),
  provider text not null check (provider='neo_store'),
  enabled boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key(client_id, provider)
);
alter table public.company_integrations enable row level security;
revoke all on public.company_integrations from public, anon, authenticated;

create function public.neo_admin_store(company uuid, activate boolean default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  current_state boolean;
begin
  perform public.neo_admin('{"action":"list"}'::jsonb);
  if not exists(select 1 from public.wa_clients where id=company and active and slug<>'neo-core-sys')
    then raise insufficient_privilege; end if;
  if activate is not null then
    insert into public.company_integrations(client_id,provider,enabled)
      values(company,'neo_store',activate)
      on conflict(client_id,provider) do update set enabled=excluded.enabled,updated_at=now();
    insert into public.audit_logs(client_id,actor_id,action,resource_id)
      values(company,auth.uid(),case when activate then 'catalog.enabled' else 'catalog.disabled' end,'neo_store');
  end if;
  select enabled into current_state from public.company_integrations where client_id=company and provider='neo_store';
  return jsonb_build_object('enabled',coalesce(current_state,false));
end;
$$;
revoke all on function public.neo_admin_store(uuid,boolean) from public,anon,authenticated;
grant execute on function public.neo_admin_store(uuid,boolean) to authenticated;
