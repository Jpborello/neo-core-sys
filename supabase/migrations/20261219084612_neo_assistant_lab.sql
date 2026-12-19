-- El laboratorio comparte la autorización del panel. Nunca guarda el texto del chat.
alter table public.ai_usage add column source text not null default 'unknown'
  check (source in ('unknown','lab','whatsapp'));

create function public.neo_admin_lab(company uuid, operation text, usage_data jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  company_name text;
  result jsonb;
begin
  perform public.neo_admin('{"action":"list"}'::jsonb);
  select name into company_name from public.wa_clients where id=company;
  if not found then raise no_data_found; end if;
  if operation='context' then
    return jsonb_build_object('name',company_name,'docs',array(
      select d from (select title,content from public.knowledge_base
        where client_id=company and enabled order by created_at desc,id limit 10) d
    ));
  elsif operation='usage' then
    return (select coalesce(jsonb_agg(to_jsonb(u) order by u.created_at desc),'[]') from
      (select model,input_tokens,output_tokens,cost_usd,created_at,source from public.ai_usage
        where client_id=company order by created_at desc limit 100) u);
  elsif operation='record' then
    insert into public.ai_usage(client_id,request_id,model,input_tokens,output_tokens,cost_usd,source)
    values(company,'lab:'||(usage_data->>'request_id'),usage_data->>'model',
      (usage_data->>'input_tokens')::integer,(usage_data->>'output_tokens')::integer,
      (usage_data->>'cost_usd')::numeric,'lab')
    on conflict (client_id,request_id) do nothing;
    return '{}'::jsonb;
  end if;
  raise invalid_parameter_value;
end;
$$;
revoke all on function public.neo_admin_lab(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.neo_admin_lab(uuid,text,jsonb) to authenticated;
