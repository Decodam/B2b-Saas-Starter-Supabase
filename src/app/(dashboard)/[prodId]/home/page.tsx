import Dashboard from "@/components/containers/dashboard";
import { protect } from "@/services/user/protect";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ prodId: string }>;
}) {
  const { prodId } = await params;

  const auth = await protect({
    prodId: prodId 
  });

  return (
    <Dashboard auth={auth} root breadcrumbs={[{ label: "Home" }]}>
      <div>
        Hello {auth.profile?.firstname} — Active Product:{" "}
        <span className="font-mono">{prodId}</span>
      </div>
    </Dashboard>
  );
}
