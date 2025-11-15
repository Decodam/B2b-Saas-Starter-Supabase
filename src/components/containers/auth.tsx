/* eslint-disable @next/next/no-img-element */
import * as React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col lg:flex-row">

        {/* 🖼️ Image Section (sticky on desktop) */}
        <div className="hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:w-1/2 p-4">
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-muted shadow-sm">

            {/* 🌄 Background Image */}
            <img
              src="/auth-banner.jpg"    // ⭐ change this to your actual image
              alt="anagon Visual Banner"
              className="absolute inset-0 h-full w-full object-cover brightness-[0.85]"
            />

            {/* ✨ Overlay text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30 backdrop-blur-[1px]">
              <h1 className="text-3xl font-semibold mb-3">Welcome to anagon Studio</h1>
              <p className="max-w-sm text-sm opacity-80 mx-auto">
                The easiest way for startups to get user insights.
              </p>
            </div>

          </div>
        </div>

        {/* ✏️ Auth Form Section */}
        <div className="flex flex-1 items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </main>
  );
}
