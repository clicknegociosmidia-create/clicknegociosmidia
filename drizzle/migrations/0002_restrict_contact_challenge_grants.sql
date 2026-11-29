REVOKE ALL ON public.contact_form_challenges FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.contact_form_challenges TO service_role;