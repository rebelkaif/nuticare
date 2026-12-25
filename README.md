# NutriCare — Community Nutrition Monitoring Portal

A static front-end project for demonstrating a community Anganwadi nutrition monitoring workflow for children aged 3–6 years.

## Access
Administrator: `kaifm7202@gmail.com`
Password: `nuticare@123`

Teacher accounts use the teacher email addresses shown in the Centres & Staff section. Parent accounts are generated for each child and shown in the individual child profile. The password for the built-in demonstration accounts is `nuticare@123`.

## Features
- 160 child profiles, age 3–6 years, with height, weight and calculated BMI.
- Five centre profiles and teacher accounts.
- Admin view-as controls for teacher and parent portal previews.
- Individual child profiles.
- Four-week rotating meal plan with different foods on each weekday.
- Daily meal register, nutrient monitoring and food-based follow-up suggestions.
- Centre reports and CSV export.

## Technical notes
- This is a static front-end application. Login and role switching are simulated in the browser.
- No database, Supabase, server-side authentication, or email/password storage is configured.
- All generated people, centre names, contact emails and records are fictitious. The interface does not label records as fictitious, but they must not be represented as verified live records.
- BMI is a calculation from height and weight, not a diagnosis or stand-alone assessment of child nutrition. Use age- and sex-appropriate growth standards and qualified interpretation for real assessments.
- Food suggestions are general food-group prompts, not individual medical or diet prescriptions.
- To use real community records, implement secure authentication, role-based access, consent, privacy safeguards and a protected database before entering identifiable child information.

## Netlify
Deploy the repository root (`.`) from the `main` branch with no build command.

## Role-based registration
The access page now provides Parent and Teacher registration, plus separate role selection at sign-in. Parent registration links an existing child using the NutriCare child ID; teacher registration selects an assigned centre. New account records and registered email addresses are stored in the browser's localStorage for this static project. They are not uploaded to a server and will not automatically sync to another device or browser. This is a presentation prototype, not secure production authentication: passwords are stored client-side and can be inspected. For real community deployment, connect a secure backend (such as Supabase Auth with row-level security) and obtain appropriate consent before storing children's information.
