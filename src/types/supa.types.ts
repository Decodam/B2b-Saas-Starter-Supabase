// ---------------------------
// PROFILE
// ---------------------------
export type Profile = {
  id: string;
  updated_at: string;
  firstname: string | null;
  lastname: string | null;
  avatar_url: string | null;
  job_title: string | null;
  company_domain: string | null;
  onboarded: boolean;

  email: string | null;
  avatar_signed_url: string | null;
};

// ---------------------------
// ORGANIZATION
// ---------------------------
export type Organization = {
  id: string;
  created_at: string;
  org_name: string;
  org_domain: string;
  org_url: string | null;

  org_logo_url: string | null;
  logo_signed_url: string | null;

  products?: OrgProduct[]; // ⭐ added
};

// ---------------------------
// ORG PRODUCT
// ---------------------------
export type OrgProduct = {
  id: string;
  created_at: string;
  product_name: string;
  product_description: string | null;
  org_id: string;
};

// ---------------------------
// ROLES
// ---------------------------
export type OrgRole =
  | "ORG_ADMIN"
  | "ORG_USER"
  | "ORG_DEV"
  | "ORG_WAIT";

// ---------------------------
// MEMBERSHIP
// ---------------------------
export type Membership = {
  role: OrgRole;
  organizations: Organization;
};

// ---------------------------
// AUTH USER (from Supabase auth)
// ---------------------------
export type AuthUser = {
  id: string;
  email: string | undefined;
};

// ---------------------------
// FULL USER (returned by getUser)
// ---------------------------
export type FullUser = {
  user: AuthUser | null;
  profile: Profile | null;
  org: Organization | null;
  membership: Membership | null;
  role: OrgRole | null;

  onboarded: boolean;

  __redirect__?: string; // optional
  restricted?: boolean; // used by protect()
};
