import AuthLayout from "@/components/containers/auth";
import Logo from "@/components/logo";
import { getUser } from "@/services/user/utils";
import Link from "next/link";

export default async function OnboardingPage() {
  const { onboarded } = await getUser();

  return (
    <AuthLayout color={[0.9, 0.8, 0.2]}>
      <section className="flex min-h-screen px-4 py-16 md:py-32">
        <div className="max-w-92 m-auto h-fit w-full">
          <div className="p-6 space-y-6">
            <div className="mb-12">
              <Link href="/" aria-label="go home">
                <Logo />
              </Link>
            </div>

            <h1 className="mb-1 mt-4 text-xl font-semibold">
              Continue with Email
            </h1>
            <p>Enter your company email to get a login code.</p>
          </div>
        </div>
      </section>
    </AuthLayout>
  );
}
