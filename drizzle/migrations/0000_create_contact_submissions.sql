CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_page text NOT NULL,
  form_title text NOT NULL,
  name text NOT NULL,
  company text NOT NULL,
  whatsapp text NOT NULL,
  segment text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  whatsapp_message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE INDEX contact_submissions_created_at_idx
  ON public.contact_submissions (created_at DESC);