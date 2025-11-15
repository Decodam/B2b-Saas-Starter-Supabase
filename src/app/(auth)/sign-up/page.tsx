import AuthLayout from "@/components/containers/auth";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import SignupFields from "./feilds";

export default function SignupPage() {
  return (
    <AuthLayout>
      <section className="flex min-h-screen px-4 py-16 md:py-32">
        <form action="" className="max-w-92 m-auto h-fit w-full">
          <div className="p-6 space-y-6">
            <div>
              <div className="mb-12">
                <Link href="/" aria-label="go home">
                  <Logo />
                </Link>
              </div>
              <h1 className="mb-1 mt-4 text-xl font-semibold">Sign Up.</h1>
              <p>Welcome! Create an account to get started</p>
            </div>

            <div className="space-y-6">
              <SignupFields />

              <Button className="w-full">Continue</Button>
            </div>
          </div>

          <p className="text-accent-foreground text-center text-sm">
            Already have an account ?
            <Button asChild variant="link" className="px-2">
              <Link href="/sign-in">Sign In</Link>
            </Button>
          </p>
        </form>
      </section>
    </AuthLayout>
  );
}
