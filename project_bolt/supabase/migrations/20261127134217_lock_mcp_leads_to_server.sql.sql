/*
# Lock MCP leads to the server role

1. Modified Tables
- `leads` — remove browser-role privileges that PostgreSQL may grant by default.

2. Security
- Revoke all table privileges from `PUBLIC`, `anon`, and `authenticated`.
- Keep SELECT access only for `service_role`, used inside the server-side MCP function.
- Existing row-level security and service-role policies remain in place.

3. Important Notes
- The MCP endpoint remains intentionally unauthenticated at the HTTP layer, but the underlying lead table is not directly reachable through the browser database API.
*/

REVOKE ALL ON public.leads FROM PUBLIC;
REVOKE ALL ON public.leads FROM anon, authenticated;
GRANT SELECT ON public.leads TO service_role;
