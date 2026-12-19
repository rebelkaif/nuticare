-- NutriCare starter schema for Supabase (PostgreSQL)
-- Apply in Supabase SQL Editor only after reviewing privacy, consent and local requirements.
create extension if not exists pgcrypto;
create type public.app_role as enum ('admin','teacher','parent','health_worker');
create type public.meal_status as enum ('provided','modified','not_provided');

create table public.centres (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 district text,
 state text default 'Karnataka',
 created_at timestamptz default now()
);
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null,
 role public.app_role not null,
 centre_id uuid references public.centres(id),
 phone text,
 created_at timestamptz default now()
);
create table public.children (
 id uuid primary key default gen_random_uuid(),
 centre_id uuid not null references public.centres(id),
 child_code text unique not null,
 full_name text not null,
 date_of_birth date not null,
 sex text,
 parent_profile_id uuid references public.profiles(id),
 guardian_name text,
 guardian_phone text,
 allergy_notes text,
 dietary_notes text,
 consent_recorded boolean not null default false,
 created_at timestamptz default now(),
 updated_at timestamptz default now()
);
create table public.growth_measurements (
 id uuid primary key default gen_random_uuid(),
 child_id uuid not null references public.children(id) on delete cascade,
 measured_on date not null,
 height_cm numeric(5,2),
 weight_kg numeric(5,2),
 measured_by uuid references public.profiles(id),
 notes text,
 created_at timestamptz default now()
);
create table public.meal_records (
 id uuid primary key default gen_random_uuid(),
 centre_id uuid not null references public.centres(id),
 served_on date not null,
 meal_slot text not null,
 planned_menu text,
 actual_food text,
 ingredients text,
 service_status public.meal_status not null,
 reason_for_change text,
 photo_path text,
 recorded_by uuid references public.profiles(id),
 created_at timestamptz default now()
);
create table public.weekly_nutrition_plans (
 id uuid primary key default gen_random_uuid(),
 centre_id uuid not null references public.centres(id),
 week_start date not null,
 food_group text not null,
 target_description text not null,
 reference_guideline text,
 created_by uuid references public.profiles(id),
 unique(centre_id, week_start, food_group)
);
create table public.weekly_nutrition_updates (
 id uuid primary key default gen_random_uuid(),
 plan_id uuid not null references public.weekly_nutrition_plans(id) on delete cascade,
 status text not null check(status in ('planned','provided','modified','not_provided')),
 notes text,
 updated_by uuid references public.profiles(id),
 updated_at timestamptz default now()
);
create table public.followups (
 id uuid primary key default gen_random_uuid(),
 child_id uuid not null references public.children(id) on delete cascade,
 created_by uuid references public.profiles(id),
 assigned_to uuid references public.profiles(id),
 concern_summary text not null,
 referral_status text default 'pending',
 followup_date date,
 resolved_at timestamptz,
 created_at timestamptz default now()
);
-- Enable RLS. Add reviewed, role-aware policies before connecting a live client.
alter table public.centres enable row level security;
alter table public.profiles enable row level security;
alter table public.children enable row level security;
alter table public.growth_measurements enable row level security;
alter table public.meal_records enable row level security;
alter table public.weekly_nutrition_plans enable row level security;
alter table public.weekly_nutrition_updates enable row level security;
alter table public.followups enable row level security;
-- IMPORTANT: No permissive policies are included intentionally. Configure policies
-- so teachers access only assigned centres, parents only linked children, health
-- workers only authorized referrals, and admins only their permitted community scope.
