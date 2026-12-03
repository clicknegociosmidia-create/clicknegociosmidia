BEGIN;
DO $$
DECLARE token uuid; response jsonb; payload jsonb := '{"sourcePage":"/contato","formTitle":"Contato","name":"Security test","company":"Test","segment":null,"details":{},"whatsappMessage":"Test","privacyAccepted":true,"privacyPolicyVersion":"2026-11-27"}';
BEGIN
  -- Isolate fixtures inside a transaction that is always rolled back.
  DELETE FROM public.contact_submissions WHERE whatsapp = '11900001234';
  token := (public.issue_contact_challenge()->>'token')::uuid;
  response := public.accept_contact_submission(token, '11900001234', payload);
  IF (response->>'status')::int <> 425 THEN RAISE EXCEPTION 'minimum 3-second delay failed'; END IF;
  UPDATE public.contact_form_challenges SET created_at = now() - interval '4 seconds' WHERE id = token;
  response := public.accept_contact_submission(token, '11900001234', payload);
  IF (response->>'status')::int <> 200 THEN RAISE EXCEPTION 'valid challenge rejected'; END IF;
  response := public.accept_contact_submission(token, '11900001234', payload);
  IF (response->>'status')::int <> 403 THEN RAISE EXCEPTION 'single-use challenge failed'; END IF;
  token := (public.issue_contact_challenge()->>'token')::uuid;
  UPDATE public.contact_form_challenges SET created_at = now() - interval '61 minutes' WHERE id = token;
  IF (public.accept_contact_submission(token, '11900001234', payload)->>'status')::int <> 403 THEN RAISE EXCEPTION 'one-hour expiration failed'; END IF;
  FOR i IN 2..5 LOOP
    token := (public.issue_contact_challenge()->>'token')::uuid;
    UPDATE public.contact_form_challenges SET created_at = now() - interval '4 seconds' WHERE id = token;
    IF (public.accept_contact_submission(token, '11900001234', payload)->>'status')::int <> 200 THEN RAISE EXCEPTION 'allowed submission rejected'; END IF;
  END LOOP;
  token := (public.issue_contact_challenge()->>'token')::uuid;
  UPDATE public.contact_form_challenges SET created_at = now() - interval '4 seconds' WHERE id = token;
  IF (public.accept_contact_submission(token, '11900001234', payload)->>'status')::int <> 429 THEN RAISE EXCEPTION 'sixth submission not blocked'; END IF;
  UPDATE public.contact_submissions SET created_at = now() - interval '11 minutes' WHERE whatsapp = '11900001234';
  IF (public.accept_contact_submission(token, '11900001234', payload)->>'status')::int <> 200 THEN RAISE EXCEPTION 'ten-minute reset failed'; END IF;
  INSERT INTO public.contact_submissions(source_page, form_title, name, company, whatsapp, details, whatsapp_message)
  SELECT '/security-test', 'Test', 'Test', 'Test', '11900000000', '{}', 'Test' FROM generate_series(1, 100);
  token := (public.issue_contact_challenge()->>'token')::uuid;
  UPDATE public.contact_form_challenges SET created_at = now() - interval '4 seconds' WHERE id = token;
  IF (public.accept_contact_submission(token, '11900004321', payload)->>'status')::int <> 429 THEN RAISE EXCEPTION 'global 100/minute submission cap failed'; END IF;
  INSERT INTO public.contact_form_challenges(created_at) SELECT now() FROM generate_series(1,100);
  IF (public.issue_contact_challenge()->>'status')::int <> 429 THEN RAISE EXCEPTION 'global 100/minute challenge cap failed'; END IF;
  IF has_function_privilege('anon', 'public.accept_contact_submission(uuid,text,jsonb)', 'EXECUTE') THEN RAISE EXCEPTION 'anonymous RPC bypass'; END IF;
  IF has_table_privilege('authenticated', 'public.contact_form_challenges', 'SELECT') THEN RAISE EXCEPTION 'challenge exposure'; END IF;
END $$;
ROLLBACK;