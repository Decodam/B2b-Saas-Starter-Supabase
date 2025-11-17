import Dashboard from "@/components/containers/dashboard";
import { protect } from "@/services/user/protect";
import { Pencil, Sparkles, Plus, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function SurveysListPage({
  params,
}: {
  params: Promise<{ prodId: string }>;
}) {
  const { prodId } = await params;

  const auth = await protect({
    prodId,
    deny: ["ORG_DEV"],
  });

  // sample data — replace with DB list soon
  const surveys = [
    {
      id: "1",
      title: "Film Industry Network Survey",
      submissions: 491,
      updated: "3 days ago",
    },
  ];

  return (
    <Dashboard auth={auth} root breadcrumbs={[{ label: "Surveys" }]}>
      <div className="space-y-6 md:px-8 md:py-12">

        {/* PAGE HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-serif italic">All Surveys</h1>

          <div className="flex gap-2">
            <Button variant={"secondary"} size={"sm"}>
              <Sparkles /> Create with AI
            </Button>
            <Button size={"sm"}>
              <Plus /> New Survey
            </Button>
          </div>
        </div>

        {/* SURVEY LIST */}
        <div className="space-y-3">
          {surveys.map((s) => (
            <div
              key={s.id}
              className="rounded-md hover:bg-muted/50 transition p-4 flex justify-between items-center"
            >
              {/* LEFT SIDE */}
              <div className="space-y-0.5">
                <div className="font-medium">{s.title}</div>
                <div className="text-sm text-muted-foreground">
                  {s.submissions} submissions · Edited {s.updated}
                </div>
              </div>

              {/* RIGHT ICONS */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <Button size={"sm"} variant={"link"}>
                  <Pencil /> Edit
                </Button>
                <Button size={"icon-sm"} variant={"ghost"}>
                  <MoreVertical />
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </Dashboard>
  );
}
