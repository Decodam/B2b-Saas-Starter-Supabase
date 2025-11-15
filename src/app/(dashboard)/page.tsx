import Dashboard from "@/components/containers/dashboard";


export default function Home({}) {
  return (
    <Dashboard root breadcrumbs={[{label: "Home"}]}>
      Home
    </Dashboard>
  );
}