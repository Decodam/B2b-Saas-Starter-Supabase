import { Ghost, ArrowLeft } from "lucide-react";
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
import AuthLayout from "@/components/containers/auth";

export default function NotFoundPage() {
  return (
    <AuthLayout color={[1, 0.5, 0]}>
      <Empty className="text-center space-y-8">
        <EmptyHeader className="space-y-6">
          <EmptyMedia variant="icon">
            <div className="p-5 rounded-full bg-muted/30 inline-flex items-center justify-center">
              <Ghost className="h-12 w-12 text-foreground" />
            </div>
          </EmptyMedia>

          <EmptyTitle className="text-4xl sm:text-5xl font-bold tracking-tight">
            Page Not Found 👻
          </EmptyTitle>

          <EmptyDescription className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Looks like you wandered off the map, babe. This page doesn’t exist —
            or it moved somewhere new.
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
          Error code: <span className="font-mono">404_NOT_FOUND</span>
        </p>
      </Empty>
    </AuthLayout>
  );
}
