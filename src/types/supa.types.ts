export type Profile = {
  id: string;
  updated_at: string;
  firstname: string | null;
  lastname: string | null;
  avatar_url: string | null;          // stored path or legacy URL
  job_title: string | null;
  company_domain: string | null;
  onboarded: boolean;
  email: string | null;               // 🔹 added
  avatar_signed_url: string | null;   // 🔹 added (computed)
};

export type Organization = {
  id: string;
  created_at: string;
  org_name: string;
  org_domain: string;
  org_url: string | null;
  org_logo_url: string | null;        // stored path or legacy URL
  logo_signed_url: string | null;     // 🔹 added (computed)
};

export type OrgRole = "ORG_ADMIN" | "ORG_USER" | "ORG_DEV" | "ORG_WAIT";

export type Membership = {
  role: OrgRole;
  organizations: Organization;
};

export type AuthUser = {
  id: string;
  email: string | undefined;
};

export type FullUser = {
  user: AuthUser | null;
  profile: Profile | null;
  org: Organization | null;
  membership: Membership | null;
  role: OrgRole | null;
  onboarded: boolean;
  __redirect__: string;
};
