"use client";

import { ServerCrash, ArrowLeft, Mail } from "lucide-react";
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

export default function ErrorPage({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <AuthLayout color={[1, 0.4, 0.4]}>
      <Empty className="text-center space-y-8">
        <EmptyHeader className="space-y-6">
          <EmptyMedia variant="icon">
            <div className="p-5 rounded-full bg-destructive/10 inline-flex items-center justify-center">
              <ServerCrash className="h-12 w-12 text-destructive" />
            </div>
          </EmptyMedia>

          <EmptyTitle className="text-4xl sm:text-5xl font-bold tracking-tight">
            Something Broke 💥
          </EmptyTitle>

          <EmptyDescription className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Our servers just had a mini meltdown. It’s not your fault, girl.
            Try again — and if it keeps happening, ping support.
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            size="lg"
            variant="outline"
            className="px-8 text-sm font-medium"
            onClick={() => reset()}
          >
            Try Again
          </Button>

          <Link href="/">
            <Button size="lg" className="px-8 text-sm font-medium">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>
        </EmptyContent>

        <p className="text-xs text-muted-foreground/70 mt-6 flex items-center justify-center gap-1">
          <Mail className="h-3 w-3" />
          Need help? Contact support
        </p>

        <p className="text-xs text-muted-foreground/40">
          Error code: <span className="font-mono">500_INTERNAL_SERVER_ERROR</span>
        </p>
      </Empty>
    </AuthLayout>
  );
}
