/*
# Create private MCP leads table

1. New Tables
- `leads` — stores the lead records exposed to the MCP server.
- `id` (uuid, primary key) — stable lead identifier.
- `name` (text, required) — lead's name.
- `course` (text, required) — course or training interest.
- `phone` (text, required) — lead's phone number.
- `lead_label` (text, required) — pipeline label used to identify Hot leads.
- `summary` (text, required) — saved lead summary.
- `quality_label` (text, required) — saved quality assessment.
- `whatsapp_followup` (text, required) — saved WhatsApp follow-up message.
- `created_at` (timestamptz) — creation time used for newest-first ordering.

2. Security
- Enable RLS on `leads`.
- Grant SELECT only to `service_role`, which is used by the server-side MCP function.
- Do not grant the browser roles access to this private lead table.
- Add separate service-role policies for each CRUD operation; only SELECT is granted because the MCP function reads saved data and does not mutate it.

3. Important Notes
- The table is intentionally separate from public contact submissions so private lead fields are not exposed through the browser's database connection.
- The MCP function is the only application surface that reads this table.
*/

CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  course text NOT NULL,
  phone text NOT NULL,
  lead_label text NOT NULL,
  summary text NOT NULL,
  quality_label text NOT NULL,
  whatsapp_followup text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS leads_hot_created_at_idx
  ON public.leads (created_at DESC)
  WHERE lead_label = 'Hot';

GRANT SELECT ON public.leads TO service_role;

DROP POLICY IF EXISTS "service_role_select_leads" ON public.leads;
CREATE POLICY "service_role_select_leads" ON public.leads
  FOR SELECT TO service_role
  USING (true);

DROP POLICY IF EXISTS "service_role_insert_leads" ON public.leads;
CREATE POLICY "service_role_insert_leads" ON public.leads
  FOR INSERT TO service_role
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_update_leads" ON public.leads;
CREATE POLICY "service_role_update_leads" ON public.leads
  FOR UPDATE TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_delete_leads" ON public.leads;
CREATE POLICY "service_role_delete_leads" ON public.leads
  FOR DELETE TO service_role
  USING (true);
