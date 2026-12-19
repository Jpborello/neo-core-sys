-- El portal de dueños no acepta identificadores de empresa.
create function public.neo_owner_portal(operation text, bot uuid default null, guidance text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  company uuid;
  membership_count int;
  info jsonb;
begin
  select count(*), (array_agg(m.client_id))[1] into membership_count,company
    from public.company_users m
    join auth.users u on u.id=m.user_id
    join auth.sessions s on s.user_id=u.id
    where m.user_id=actor and m.role='owner' and u.email_confirmed_at is not null
      and u.deleted_at is null and (u.banned_until is null or u.banned_until < now())
      and s.id::text=auth.jwt()->>'session_id'
      and (s.not_after is null or s.not_after > now());
  if membership_count<>1 or exists(select 1 from public.platform_admins where user_id=actor)
    or not exists(select 1 from public.wa_clients where id=company and active and slug<>'neo-core-sys')
  then raise insufficient_privilege; end if;

  if operation='link' then
    return (select jsonb_build_object('key',connect_key) from public.wa_clients where id=company);
  elsif operation='instructions' then
    if coalesce(length(btrim(guidance)),0)=0 or length(guidance)>6000 then raise invalid_parameter_value; end if;
    update public.ai_assistants set instructions=btrim(guidance) where client_id=company and id=bot;
    if not found then raise insufficient_privilege; end if;
    insert into public.audit_logs(client_id,actor_id,action,resource_id)
      values(company,actor,'owner.instructions',bot::text);
  elsif operation is distinct from 'profile' then raise insufficient_privilege;
  end if;
  select jsonb_build_object(
    'id',c.id,'name',c.name,
    'catalog',exists(select 1 from public.company_integrations where client_id=c.id and provider='neo_store' and enabled),
    'bots',array(select b from (select id,name,instructions,enabled from public.ai_assistants where client_id=c.id order by created_at) b),
    'lines',array(select display_phone from public.wa_connections where client_id=c.id and status='ok' and display_phone is not null)
  ) into info from public.wa_clients c where c.id=company;
  return info;
end;
$$;
revoke all on function public.neo_owner_portal(text,uuid,text) from public, anon, authenticated;
grant execute on function public.neo_owner_portal(text,uuid,text) to authenticated;
