# Fridge Rescue rollout checklist

This candidate integrates optional AI photo recognition to Farefully's existing Pantry and Cook from your cupboards. AI returns food names only. Users choose exact catalogue ingredients and type quantities; confirmed quantities replace those pantry entries. Existing dietary exclusions and recipe costing stay authoritative. Images are compressed locally and not persisted by Farefully; the OpenAI API receives the compressed image. No API credentials are in GitHub.

## Before release (keep disabled until all checked)
The two photo entry sections in app/index.html are hidden by default, pending these gates. Remove their hidden attributes only after the authorised signed-in staging test succeeds. The manual home-to-pantry shortcut is independent of the AI photo flow.
1. Review the optional photo-processing notice in /privacy/ and provider data processing/retention/transfer safeguards. Verify the chosen OpenAI API project has appropriate data controls. Do not publish until ready.
2. In Supabase project farefully-production, review and apply `supabase/fridge-rescue-setup.sql` through the SQL editor or approved migration tooling. The service-role-only RPC reserves attempts atomically across the account and globally. An unavailable quota or membership check fails closed. Review database security advisors after applying.
3. Set Edge Function secrets in the Supabase dashboard, never in GitHub or chat: OPENAI_API_KEY (restricted project key), FAREFULLY_OPENAI_VISION_MODEL (a tested image-input Responses API model with strict structured output), and FAREFULLY_FRIDGE_RESCUE_ENABLED=false initially. Configure project API usage monitoring and spend safeguards; the quota is a request cap, not a guaranteed monetary budget.
4. Deploy `farefully-fridge-rescue` using Supabase deployment tooling. Keep JWT verification; the handler also independently authenticates the user.
5. Run the tests below, then enable only for an authorised integration test and perform a signed-in scan of a non-sensitive test photo on staging: check correct detection, corrections, empty and duplicate items, upload failures, quota enforcement, dietary exclusions, stock persistence, and mobile camera behaviour. Test both Free and Plus accounts.
6. Confirm privacy review and verify no production user photos are included in logs. Merge and deploy the frontend only after the backend and signed-in test pass. Disable the server-side feature flag immediately if provider behaviour, privacy, or cost is unexpected.

## Initial limits
3 attempts per Free account, 20 per Plus account per UK calendar week; 100 attempts across all accounts per UK calendar day. Failed provider requests count to prevent unlimited spending attempts. Manual pantry and recipe matching remain free. The backend does not identify allergens, safe food, exact quantities, or invent recipe prices.

## Tests
- node tests/fridge-rescue-smoke.mjs
- node --experimental-strip-types tests/fridge-rescue-edge-smoke.mjs
- node tests/planner-startup-smoke.mjs
- node tests/household-fit-smoke.mjs

The mocked backend tests do not call OpenAI or Supabase; real signed-in recognition remains a launch gate.