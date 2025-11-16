import AuthLayout from "@/components/containers/auth";
import Logo from "@/components/logo";
import Link from "next/link";
import { getUser } from "@/services/user/utils";
import OnboardingFields from "./feilds";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const { user } = await getUser({ doNotRedirectToOnboarding: true });

  if (!user) {
    return redirect("/auth");
  }

  return (
    <AuthLayout color={[0.9, 0.8, 0.2]}>
      <section className="flex min-h-screen px-4 py-16 md:py-32">
        <div className="max-w-96 m-auto w-full space-y-8">
          <div className="mb-8">
            <Link href="/">
              <Logo />
            </Link>
          </div>

            <h1 className="mb-1 mt-4 text-xl font-semibold">
              Profile Setup
            </h1>
            <p>Let&apos;s finish your onboarding.</p>

          <OnboardingFields user={user} />
        </div>
      </section>
    </AuthLayout>
  );
}
