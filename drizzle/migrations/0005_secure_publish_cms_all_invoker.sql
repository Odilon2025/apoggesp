ALTER FUNCTION public.publish_cms_all(text) SECURITY INVOKER;
REVOKE EXECUTE ON FUNCTION public.publish_cms_all(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_cms_all(text) TO authenticated, service_role;