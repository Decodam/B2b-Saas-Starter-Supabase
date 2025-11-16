// =======================================
//  AUTH USER
// =======================================
export type AuthUser = {
  id: string;
  email: string;
};

// =======================================
//  PROFILE
// =======================================
export type Profile = {
  id: string;
  updated_at: string;
  firstname: string | null;
  lastname: string | null;
  avatar_url: string | null;          // stored path
  avatar_signed_url?: string | null;  // 🔥 added
  job_title: string | null;
  company_domain: string | null;
  onboarded: boolean;
  email?: string;                     // 🔥 added
};

// =======================================
//  ORGANIZATION
// =======================================
export type Organization = {
  id: string;
  created_at: string;
  org_name: string;
  org_domain: string;
  org_url: string | null;
  org_logo_url: string | null;        // stored path
  org_logo_signed_url?: string | null; // 🔥 added
};

// =======================================
//  MEMBERSHIP
// =======================================
export type OrgRole = "ORG_ADMIN" | "ORG_USER" | "ORG_DEV" | null;

export type Membership = {
  role: OrgRole;
  organizations: Organization;
};

// =======================================
//  FULL USER RETURN TYPE
// =======================================
export type FullUser = {
  user: AuthUser;
  profile: Profile | null;
  org: Organization | null;
  membership: Membership | null;
  role: OrgRole;
  onboarded: boolean;
};
