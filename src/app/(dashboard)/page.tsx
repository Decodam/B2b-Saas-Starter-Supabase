import Dashboard from "@/components/containers/dashboard";
import { getUser } from "@/services/user/utils";

export default async function DashboardPage() {
  const { user, profile, role } = await getUser();

  if (!user || !profile || !role) {
    return <div>Loading...</div>;
  }

  return (
    <Dashboard user={profile} role={role} root breadcrumbs={[{ label: "Home" }]}>
      <div>Welcome {profile?.firstname} {user?.id}</div>;
    </Dashboard>
  );
}
