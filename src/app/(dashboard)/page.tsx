import Dashboard from "@/components/containers/dashboard";
import { getUser } from "@/services/user/utils";

export default async function DashboardPage() {
  const { user, profile } = await getUser();

  if (!user || !profile) {
    return <div>Loading...</div>;
  }

  return (
    <Dashboard user={profile} root breadcrumbs={[{ label: "Home" }]}>
      <div>Welcome {profile?.firstname} {user?.id}</div>;
    </Dashboard>
  );
}
