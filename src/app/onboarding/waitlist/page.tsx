import { Hourglass, ArrowLeft } from "lucide-react";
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

export default function WaitlistPage() {
  return (
    <AuthLayout>
      <Empty className="text-center space-y-8">
        <EmptyHeader className="space-y-6">
          <EmptyMedia variant="icon">
            <div className="p-5 rounded-full bg-primary/10 inline-flex items-center justify-center">
              <Hourglass className="h-12 w-12 text-primary" />
            </div>
          </EmptyMedia>

          <EmptyTitle className="text-4xl sm:text-5xl font-bold tracking-tight">
            You’re on the Waitlist 🙂
          </EmptyTitle>

          <EmptyDescription className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Your team admin has been notified. Sit tight bestie — once they
            approve you, you’ll be let in.
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button
              size="lg"
              variant="outline"
              className="px-8 text-sm font-medium"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>
        </EmptyContent>

        <p className="text-xs text-muted-foreground/70 mt-8">
          Status: <span className="font-mono">ORG_WAIT</span> — pending admin
          approval 👀
        </p>
      </Empty>
    </AuthLayout>
  );
}
