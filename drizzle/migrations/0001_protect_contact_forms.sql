CREATE TABLE public.contact_form_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_form_challenges TO service_role;
ALTER TABLE public.contact_form_challenges ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_whatsapp_created_idx ON public.contact_submissions (whatsapp, created_at DESC);

CREATE FUNCTION public.issue_contact_challenge() RETURNS jsonb
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE token uuid;
BEGIN
  PERFORM pg_advisory_xact_lock(77123901);
  DELETE FROM public.contact_form_challenges WHERE created_at < now() - interval '1 hour';
  IF (SELECT count(*) FROM public.contact_form_challenges WHERE created_at > now() - interval '1 minute') >= 100 THEN
    RETURN jsonb_build_object('status', 429);
  END IF;
  INSERT INTO public.contact_form_challenges DEFAULT VALUES RETURNING id INTO token;
  RETURN jsonb_build_object('status', 200, 'token', token);
END $$;
REVOKE ALL ON FUNCTION public.issue_contact_challenge() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.issue_contact_challenge() TO service_role;

CREATE FUNCTION public.accept_contact_submission(p_token uuid, p_phone text, p_payload jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE issued_at timestamptz; new_id uuid;
BEGIN
  PERFORM pg_advisory_xact_lock(77123901);
  SELECT created_at INTO issued_at FROM public.contact_form_challenges WHERE id = p_token FOR UPDATE;
  IF issued_at IS NULL OR issued_at < now() - interval '1 hour' THEN RETURN jsonb_build_object('status', 403); END IF;
  IF issued_at > now() - interval '3 seconds' THEN RETURN jsonb_build_object('status', 425); END IF;
  IF (SELECT count(*) FROM public.contact_submissions WHERE created_at > now() - interval '1 minute') >= 100
     OR (SELECT count(*) FROM public.contact_submissions WHERE whatsapp = p_phone AND created_at > now() - interval '10 minutes') >= 5 THEN
    RETURN jsonb_build_object('status', 429);
  END IF;
  -- Keep the issuance row for the full hour so successful submissions cannot reset issuance limits.
  UPDATE public.contact_form_challenges SET id = gen_random_uuid() WHERE id = p_token;
  INSERT INTO public.contact_submissions(source_page, form_title, name, company, whatsapp, segment, details, whatsapp_message)
  VALUES(p_payload->>'sourcePage', p_payload->>'formTitle', p_payload->>'name', p_payload->>'company', p_phone,
    p_payload->>'segment', p_payload->'details', p_payload->>'whatsappMessage') RETURNING id INTO new_id;
  RETURN jsonb_build_object('status', 200, 'id', new_id);
END $$;
REVOKE ALL ON FUNCTION public.accept_contact_submission(uuid, text, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.accept_contact_submission(uuid, text, jsonb) TO service_role;