-- El permiso se otorga por separado a una cuenta verificada de cada entorno.
create table public.platform_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.platform_admins enable row level security;
revoke all on public.platform_admins from public, anon, authenticated;

create function public.neo_admin(payload jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  op text := payload->>'action';
  company uuid;
  item uuid;
  company_slug text;
  label text := btrim(payload->>'name');
  result jsonb;
begin
  if not exists (
    select 1 from public.platform_admins a
    join auth.users u on u.id=a.user_id
    join auth.sessions s on s.user_id=u.id
    where a.user_id=actor and u.email_confirmed_at is not null
      and (u.banned_until is null or u.banned_until < now())
      and s.id::text=auth.jwt()->>'session_id'
      and (s.not_after is null or s.not_after > now())
  ) then raise insufficient_privilege; end if;

  if op='list' then
    return (select coalesce(jsonb_agg(to_jsonb(c) order by c.name),'[]')
      from (select id,name,slug,active from public.wa_clients) c);
  elsif op='create' then
    company_slug := payload->>'slug';
    if coalesce(length(label),0) not between 1 and 100 or company_slug is null
       or length(company_slug)>60 or company_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or company_slug='neo-core-sys' then raise invalid_parameter_value; end if;
    insert into public.wa_clients(name,slug) values(label,company_slug)
      returning id,jsonb_build_object('id',id,'name',name,'slug',slug,'active',active) into company,result;
    insert into public.audit_logs(client_id,actor_id,action,resource_id)
      values(company,actor,'company.created',company::text);
    return result;
  end if;

  company := (payload->>'client')::uuid;
  select slug into company_slug from public.wa_clients where id=company;
  if not found then raise no_data_found; end if;
  if op='detail' then
    return jsonb_build_object(
      'phones',array(select p from (select phone_number_id,display_phone,status from public.wa_connections where client_id=company) p),
      'bots',array(select b from (select id,name,instructions,model,enabled from public.ai_assistants where client_id=company order by created_at) b),
      'docs',array(select d from (select id,title,content,enabled from public.knowledge_base where client_id=company order by created_at desc) d),
      'usage',array(select u from (select model,input_tokens,output_tokens,cost_usd,created_at from public.ai_usage where client_id=company order by created_at desc limit 100) u),
      'messages',array(select m from (select w.phone_number_id,w.chat,w.role,w.content,w.created_at from public.wa_messages w
        join public.wa_connections c on c.phone_number_id=w.phone_number_id where c.client_id=company order by w.created_at desc limit 50) m)
    );
  end if;
  if company_slug='neo-core-sys' then raise insufficient_privilege; end if;
  item := (payload->>'id')::uuid;
  if op='bot' then
    if coalesce(length(label),0) not between 1 and 80 or coalesce(length(btrim(payload->>'instructions')),0) not between 1 and 6000
      or length(payload->>'model')>120 then raise invalid_parameter_value; end if;
    if item is null then
      insert into public.ai_assistants(client_id,name,instructions,model,enabled)
        values(company,label,payload->>'instructions',nullif(payload->>'model',''),payload->'enabled' is not distinct from 'true'::jsonb) returning id into item;
    else
      update public.ai_assistants set name=label,instructions=payload->>'instructions',model=nullif(payload->>'model',''),
        enabled=(payload->'enabled' is not distinct from 'true'::jsonb) where id=item and client_id=company returning id into item;
    end if;
  elsif op='doc' then
    if coalesce(length(btrim(payload->>'title')),0) not between 1 and 120 or coalesce(length(btrim(payload->>'content')),0) not between 1 and 12000 then raise invalid_parameter_value; end if;
    if item is null then
      insert into public.knowledge_base(client_id,title,content,enabled)
        values(company,payload->>'title',payload->>'content',payload->'enabled' is not distinct from 'true'::jsonb) returning id into item;
    else
      update public.knowledge_base set title=payload->>'title',content=payload->>'content',
        enabled=(payload->'enabled' is not distinct from 'true'::jsonb) where id=item and client_id=company returning id into item;
    end if;
  else raise invalid_parameter_value;
  end if;
  if item is null then raise no_data_found; end if;
  insert into public.audit_logs(client_id,actor_id,action,resource_id) values(company,actor,op||'.saved',item::text);
  return '{}'::jsonb;
end;
$$;
revoke all on function public.neo_admin(jsonb) from public,anon,authenticated;
grant execute on function public.neo_admin(jsonb) to authenticated;
