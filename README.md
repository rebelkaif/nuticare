# NutriCare – Community Child Nutrition Demo

Static demonstration website for Anganwadi teachers, parents and administrators.

## Demo data
- 150 synthetic child profiles across two sample centres.
- Synthetic names and measurements are for demonstration only; they are not real children or clinical assessments.
- Allergy and nutrition follow-up fields are sample records and must not be treated as diagnoses.
- Existing browser data is retained. On first load after this update, missing synthetic profiles are added until the register contains 150 children.

## Run locally
Open `index.html` in a modern browser.

## Important limitations
This starter currently saves changes in the browser's local storage only. It does not yet provide shared multi-device data, production authentication, server-side permissions, or real parent notifications. Do not enter real children's personal or health data until a secure backend (for example Supabase), authentication, and row-level access policies have been configured and tested.
