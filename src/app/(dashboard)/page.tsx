import Dashboard from "@/components/containers/dashboard";
import { protect } from "@/services/user/protect";

export default async function DashboardPage() {
  const auth = await protect({ deny: ["ORG_USER"] });

  return (
    <Dashboard auth={auth} root breadcrumbs={[{ label: "Home" }]}>
      <div>Hello {auth.profile?.firstname}</div>
    </Dashboard>
  );
}
