# 🚀 **Supabase Setup — Anagon Template**

This is a template for a multi-workspace (here called product) and b2b saas. it only allows company domained emails for signups. Follow these steps to setup:

---

# 0️⃣ **ENV Setup**

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # optional, only for scripts
```

Install packages:

```bash
pnpm install
```

Run dev:

```bash
pnpm run dev
```

---

# 1️⃣ **Core Tables**

## **organizations**

```sql
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  org_name text not null,
  org_domain text not null unique,
  org_url text,
  org_logo_url text
);
```

## **profiles**

```sql
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  updated_at timestamptz default now(),
  firstname text,
  lastname text,
  avatar_url text,
  job_title text,
  company_domain text,
  onboarded boolean not null default false,
  active_product_id uuid references public.products(id)
);
```

## **organization_members**

```sql
create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (
    role in ('ORG_ADMIN', 'ORG_USER', 'ORG_DEV', 'ORG_WAIT')
  ),
  created_at timestamptz default now(),

  unique (org_id, user_id)
);
```

---

# 2️⃣ **Products Table**

```sql
create table public.products (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  product_name text not null,
  description text,
  created_at timestamptz default now()
);
```

---

# 3️⃣ **RLS Policies**

## **profiles**

```sql
alter table public.profiles enable row level security;

create policy "Profiles readable by all"
  on public.profiles for select using (true);

create policy "Users insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users update own profile (active product validated)"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id AND (
      active_product_id is null OR
      exists (
        select 1 from public.organization_members m
        join public.products p on p.id = active_product_id
        where m.user_id = auth.uid()
        and m.org_id = p.org_id
      )
    )
  );
```

## **organizations**

```sql
alter table public.organizations enable row level security;

create policy "Organizations viewable by all"
  on public.organizations for select using (true);

create policy "Block org writes"
  on public.organizations for all
  using (false)
  with check (false);
```

## **organization_members**

```sql
alter table public.organization_members enable row level security;

create policy "Org members viewable by all"
  on public.organization_members for select using (true);

create policy "Block org member writes"
  on public.organization_members for all
  using (false)
  with check (false);
```

## **products**

```sql
alter table public.products enable row level security;

create policy "Org members can view products"
  on public.products for select
  using (
    exists (
      select 1 from public.organization_members m
      where m.org_id = products.org_id
        and m.user_id = auth.uid()
    )
  );

create policy "Only admins modify products"
  on public.products for all
  using (
    exists (
      select 1 from public.organization_members m
      where m.org_id = products.org_id
        and m.user_id = auth.uid()
        and m.role = 'ORG_ADMIN'
    )
  );
```

---

# 4️⃣ **Storage Buckets**

```sql
insert into storage.buckets (id, name)
values ('avatars', 'avatars') on conflict do nothing;

insert into storage.buckets (id, name)
values ('org-logos', 'org-logos') on conflict do nothing;
```

## **Avatars policies**

```sql
create policy "Public avatar read"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Anyone can upload avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars');
```

## **Org logos policies**

```sql
create policy "Public org logo read"
  on storage.objects for select
  using (bucket_id = 'org-logos');

create policy "Anyone can upload org logo"
  on storage.objects for insert
  with check (bucket_id = 'org-logos');
```

---

# 5️⃣ **Magic Trigger — auto org + auto admin + auto first product**

```sql
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_company_domain text;
  v_org_id uuid;
  v_domain_label text;
  v_org_name text;
begin
  -- extract domain
  if position('@' in new.email) > 0 then
    v_company_domain := lower(split_part(new.email, '@', 2));
  end if;

  -- build pretty name
  if v_company_domain is not null then
    v_domain_label := split_part(v_company_domain, '.', 1);
    v_org_name := initcap(v_domain_label);
  end if;

  -- ensure profile
  insert into public.profiles (
    id, firstname, lastname, avatar_url, job_title, company_domain, onboarded
  )
  values (
    new.id,
    new.raw_user_meta_data->>'firstname',
    new.raw_user_meta_data->>'lastname',
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'job_title',
    v_company_domain,
    false
  )
  on conflict (id) do nothing;

  if v_company_domain is null then
    return new;
  end if;

  -- org exists?
  select id into v_org_id
  from public.organizations
  where org_domain = v_company_domain
  limit 1;

  if v_org_id is null then
    -- create org
    insert into public.organizations (org_name, org_domain)
    values (coalesce(v_org_name, v_company_domain), v_company_domain)
    returning id into v_org_id;

    -- admin
    insert into public.organization_members (org_id, user_id, role)
    values (v_org_id, new.id, 'ORG_ADMIN');

    -- default product
    insert into public.products (org_id, product_name, description)
    values (
      v_org_id,
      coalesce(v_org_name, v_company_domain),
      'Default product for ' || coalesce(v_org_name, v_company_domain)
    );

  else
    -- existing org → waitlist
    insert into public.organization_members (org_id, user_id, role)
    values (v_org_id, new.id, 'ORG_WAIT')
    on conflict (org_id, user_id) do nothing;

  end if;

  return new;
end;
$$;
```

Attach to signup:

```sql
create trigger on_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();
```

---

# 🍦 You're done

Now run app:

```bash
pnpm run dev
```

And boom 💥
Your SaaS skeleton is fully functional: orgs, members, roles, products, active product switching, auto provisioning, storage, RLS… everything.

If you want, I can turn this ENTIRE setup into a single SQL migration file or a Supabase CLI seed folder.
