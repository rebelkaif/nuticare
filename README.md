# NutriCare

Supabase-backed child growth and nutrition management application for Anganwadi centres. This version removes the demo login and fabricated child records. No child data or clinical nutrient targets are preloaded.

## Features
- Supabase email/password authentication.
- Role-based access for administrators, teachers, parents and health workers.
- Centre-scoped child profiles and verified parent-child links.
- Dated growth measurements and BMI calculation; WHO growth z-scores are not calculated until validated reference data is installed.
- Daily meal service records, diet plans, food inventory and follow-ups.
- Nutrient intake observations compared with explicitly configured age-band targets.
- CSV exports and responsive desktop/mobile interface.
- PostgreSQL row-level security policies.

## Publish with Netlify
1. Merge the upgrade branch into `main` in GitHub.
2. In Netlify select **Add new site → Import an existing project → GitHub** and select `rebelkaif/nuticare`.
3. Set build command to blank and publish directory to `.`.
4. Deploy. Future commits to the connected branch automatically redeploy.

## Supabase setup
1. Create a Supabase project.
2. Run `supabase_schema.sql` in Supabase SQL Editor.
3. Create the first user in Authentication → Users. The database trigger gives self-registered accounts only the parent role; it does not grant staff or admin privileges.
4. Create a centre and administrator profile in SQL Editor, replacing the UUIDs:
   ```sql
   insert into public.centres(name,district,state)
   values ('Your Anganwadi Centre','Your district','Karnataka') returning id;
   ```
   Use the returned centre UUID and Auth user UUID. If the auth user already has an automatically created parent profile, update its role and centre as shown below:
   ```sql
   insert into public.profiles(id,full_name,role,centre_id)
   values ('AUTH-USER-UUID','Administrator Name','admin','CENTRE-UUID')
   on conflict (id) do update set full_name=excluded.full_name, role='admin', centre_id=excluded.centre_id;
   ```
5. Open NutriCare's Database setup and enter the Supabase Project URL and public anon/publishable key. Never enter a service-role key.
6. New parent registrations receive a parent profile automatically. Administrators must create staff profiles or change roles only after identity verification. Link a verified parent to a child in `child_guardians`.
7. Add age-specific nutrient targets only after a qualified nutrition professional selects and documents the authoritative guideline, reference year, age bands and units.

## Data and clinical safeguards
- No preloaded synthetic child profiles. Real child data should be entered only after consent, privacy notice, retention and access procedures are approved.
- Teacher/health-worker access is centre-scoped; parent access is restricted to linked children.
- Admin bootstrap is manual and controlled. Public sign-up creates no staff/admin privileges.
- BMI is a calculation, not a diagnosis. WHO BMI-for-age, weight-for-age, height-for-age and weight-for-height z-scores require official reference tables and validated calculation software; these are not yet integrated.
- Nutrient estimates require actual foods, edible quantities, recipe yields and a validated food-composition database. Below-target records are screening prompts, not deficiency diagnoses or supplement prescriptions.
- Meal service records do not prove individual child consumption.
- The app stores only public Supabase connection settings in browser local storage. Do not expose a service-role key.

## Current implementation boundary
Diet plans are stored as date ranges; individual day/meal items have schema support but the UI editor is a follow-on enhancement. Notifications, messaging, audited change history, WHO z-score computation and production penetration/security testing are not complete. Do not treat the application as ready for real children's health data until these are completed and independently tested.
