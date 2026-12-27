/*
# Create contact_enquiries table (single-tenant, no auth)

1. New Tables
- `contact_enquiries` — stores membership/contact form submissions from the gym website.
  - `id` (uuid, primary key)
  - `name` (text, not null) — full name of the enquirer
  - `email` (text, not null) — contact email
  - `phone` (text, not null) — contact phone number
  - `message` (text, not null) — enquiry message
  - `created_at` (timestamptz, default now()) — submission timestamp

2. Security
- Enable RLS on `contact_enquiries`.
- Grant INSERT to `anon` + `authenticated` so the public contact form (no sign-in) can submit enquiries via the anon-key client.
- No SELECT/UPDATE/DELETE grants: enquiries are private to the gym owner (retrieved via the Supabase dashboard) and must never be exposed to the public frontend.
- INSERT policy for anon + authenticated with a lightweight CHECK that required fields are non-empty, so the form works without login but cannot write garbage/null rows.
*/

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_enquiry" ON contact_enquiries;
CREATE POLICY "anon_insert_enquiry" ON contact_enquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    name IS NOT NULL AND length(btrim(name)) > 0
    AND email IS NOT NULL AND length(btrim(email)) > 0
    AND phone IS NOT NULL AND length(btrim(phone)) > 0
    AND message IS NOT NULL AND length(btrim(message)) > 0
  );
