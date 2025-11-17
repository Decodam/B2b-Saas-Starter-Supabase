import { Mail, ArrowLeft, HeartCrack } from "lucide-react";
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

export default function ContactSupport() {
  return (
    <AuthLayout>
      <Empty className="text-center space-y-8">
        <EmptyHeader className="space-y-6">
          <EmptyMedia variant="icon">
            <div className="p-5 rounded-full bg-destructive/10 inline-flex items-center justify-center">
              <HeartCrack className="h-12 w-12 text-destructive" />
            </div>
          </EmptyMedia>

          <EmptyTitle className="text-4xl sm:text-5xl font-bold tracking-tight">
            Something’s Not Right 😕
          </EmptyTitle>

          <EmptyDescription className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Looks like there’s an issue with your organisation access. If this
            keeps happening, please reach out to support.
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button size="lg" className="px-8 text-sm font-medium">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>

          <Button
            size="lg"
            variant="outline"
            className="px-8 text-sm font-medium"
            asChild
          >
            <Link href="mailto:support@anagon.com">
              <Mail className="mr-2 h-4 w-4" /> Contact Support
            </Link>
          </Button>
        </EmptyContent>

        <p className="text-xs text-muted-foreground/70 mt-8">
          Status: <span className="font-mono">ORG_UNKNOWN_ERROR</span>
        </p>
      </Empty>
    </AuthLayout>
  );
}
