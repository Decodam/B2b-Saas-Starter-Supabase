import { LockKeyhole, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import Link from "next/link";
import { OrgRole } from "@/types/supa.types";

export default function RestrictedPage({role}: {role?: OrgRole | null}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <Empty className="text-center space-y-8">
        <EmptyHeader className="space-y-6">
          <EmptyMedia variant="icon">
            <div className="p-5 rounded-full bg-destructive/10 inline-flex items-center justify-center">
              <LockKeyhole className="h-12 w-12 text-destructive" />
            </div>
          </EmptyMedia>

          <EmptyTitle className="text-4xl sm:text-5xl font-bold tracking-tight">
            Access Restricted 😭
          </EmptyTitle>

          <EmptyDescription className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Your role doesn’t allow access to this page. Please contact your admin to request page access
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button size="lg" className="px-8 text-sm font-medium">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>
        </EmptyContent>

        <p className="text-xs text-muted-foreground/70 mt-8">
          Status: <span className="font-mono">PERMISSION_DENIED</span> {role && `for ${role}`}
        </p>
      </Empty>
    </div>
  );
}
