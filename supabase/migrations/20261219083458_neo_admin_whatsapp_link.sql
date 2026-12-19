-- Solo el administrador puede consultar el enlace de una empresa activa.
create function public.neo_admin_whatsapp_link(company uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  link_key text;
begin
  -- Reutiliza la validación de usuario, sesión y rol del panel.
  perform public.neo_admin('{"action":"list"}'::jsonb);
  select connect_key into link_key from public.wa_clients
    where id=company and active and slug <> 'neo-core-sys'
      and connect_key ~ '^[a-f0-9]{16,64}$';
  return jsonb_build_object('key',link_key);
end;
$$;
revoke all on function public.neo_admin_whatsapp_link(uuid) from public, anon, authenticated;
grant execute on function public.neo_admin_whatsapp_link(uuid) to authenticated;
