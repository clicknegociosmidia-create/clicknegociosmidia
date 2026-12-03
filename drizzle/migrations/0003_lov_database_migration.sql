ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS privacy_accepted boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS privacy_policy_version text,
  ADD COLUMN IF NOT EXISTS privacy_accepted_at timestamptz;

CREATE OR REPLACE FUNCTION public.accept_contact_submission(p_token uuid, p_phone text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE issued_at timestamptz; new_id uuid; policy_version text;
BEGIN
  PERFORM pg_advisory_xact_lock(77123901);
  IF coalesce((p_payload->>'privacyAccepted')::boolean, false) IS NOT TRUE THEN
    RETURN jsonb_build_object('status', 400);
  END IF;
  policy_version := nullif(trim(coalesce(p_payload->>'privacyPolicyVersion', '')), '');
  IF policy_version IS NULL THEN
    RETURN jsonb_build_object('status', 400);
  END IF;
  SELECT created_at INTO issued_at FROM public.contact_form_challenges WHERE id = p_token FOR UPDATE;
  IF issued_at IS NULL OR issued_at < now() - interval '1 hour' THEN RETURN jsonb_build_object('status', 403); END IF;
  IF issued_at > now() - interval '3 seconds' THEN RETURN jsonb_build_object('status', 425); END IF;
  IF (SELECT count(*) FROM public.contact_submissions WHERE created_at > now() - interval '1 minute') >= 100
     OR (SELECT count(*) FROM public.contact_submissions WHERE whatsapp = p_phone AND created_at > now() - interval '10 minutes') >= 5 THEN
    RETURN jsonb_build_object('status', 429);
  END IF;
  -- Keep the issuance row for the full hour so successful submissions cannot reset issuance limits.
  UPDATE public.contact_form_challenges SET id = gen_random_uuid() WHERE id = p_token;
  INSERT INTO public.contact_submissions(
    source_page, form_title, name, company, whatsapp, segment, details, whatsapp_message,
    privacy_accepted, privacy_policy_version, privacy_accepted_at
  )
  VALUES(
    p_payload->>'sourcePage', p_payload->>'formTitle', p_payload->>'name', p_payload->>'company', p_phone,
    p_payload->>'segment', p_payload->'details', p_payload->>'whatsappMessage',
    true, policy_version, now()
  ) RETURNING id INTO new_id;
  RETURN jsonb_build_object('status', 200, 'id', new_id);
END $function$;

REVOKE ALL ON FUNCTION public.accept_contact_submission(uuid, text, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.accept_contact_submission(uuid, text, jsonb) TO service_role;