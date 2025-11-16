"use client";

import * as React from "react";
import Iridescence from "@/components/bits/Iridescence";
import { ButtonModeToggle } from "../bits/custom-theme-togglers";

export default function AuthLayout({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: [number, number, number];
}) {
  return (
    <main className="relative flex min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col lg:flex-row">
        {/* 🌀 Iridescence Section (sticky on desktop) */}
        <div className="hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:w-2/5 p-4">
          <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-sm">
            {/* 🌈 Shader Background */}
            <Iridescence
              color={color || [2.0, 0.9, 0.6]} // soft golden-white tint (customize)
              speed={0.8} // motion speed
              amplitude={0.15} // warp intensity
              mouseReact={true} // follow mouse
            />

            {/* ✨ Dark overlay for readability */}
            <div className="absolute dark:flex hidden inset-0 bg-black/30 backdrop-blur-[1px]" />
          </div>
        </div>
        <div className="fixed top-4 right-4">
          <ButtonModeToggle />
        </div>

        {/* ✏️ Auth Form Section */}
        <div className="flex flex-1 items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </main>
  );
}
