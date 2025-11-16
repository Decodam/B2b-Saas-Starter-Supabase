/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { createSupaClient } from "@/lib/supabase/client";
import Image from "next/image";
import { AuthUser } from "@/types/supa.types";

export default function OnboardingFields({ user }: { user: AuthUser }) {
  const supabase = createSupaClient();

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function uploadAvatar(file: File) {
    const ext = file.name.split(".").pop();
    const path = `${user.id}.${ext}`; // we store THIS in DB

    const { error } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true });

    if (error) throw error;

    // store path, not publicUrl
    return path;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      let avatar_url = null;

      if (avatarFile) {
        avatar_url = await uploadAvatar(avatarFile);
      }

      // 🟦 1) UPDATE AUTH USER (display name in auth metadata)
      const fullName = `${firstname} ${lastname}`.trim();
      const { error: authErr } = await supabase.auth.updateUser({
        data: {
          full_name: fullName,
        },
      });
      if (authErr) throw authErr;

      // 🟩 2) UPDATE PROFILE TABLE
      const { error: profileErr } = await supabase
        .from("profiles")
        .update({
          firstname,
          lastname,
          job_title: jobTitle,
          avatar_url,
          onboarded: true,
        })
        .eq("id", user.id);

      if (profileErr) throw profileErr;

      window.location.href = "/";
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* FIRST + LAST NAME */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>First name</Label>
          <Input
            required
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Last name</Label>
          <Input
            required
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />
        </div>
      </div>

      {/* JOB TITLE */}
      <div className="space-y-2">
        <Label>Your role at your company</Label>
        <Input
          required
          placeholder="e.g. Product Manager"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
      </div>

      {/* AVATAR UPLOAD */}
      <div className="space-y-3">
        <Label>Profile Photo</Label>

        <label className="flex items-center gap-4 p-4 border rounded-xl cursor-pointer hover:bg-accent/20 transition">
          {/* Preview */}
          <div className="h-16 w-16 rounded-md overflow-hidden bg-muted flex items-center justify-center">
            {avatarFile ? (
              <Image
                src={URL.createObjectURL(avatarFile)}
                alt="avatar preview"
                width={64}
                height={64}
              />
            ) : (
              <span className="text-xs text-muted-foreground">No Photo</span>
            )}
          </div>

          <div className="text-sm text-muted-foreground">
            Upload your profile photo
          </div>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      {/* Error */}
      {errorMsg && (
        <p className="text-sm text-destructive text-center">{errorMsg}</p>
      )}

      {/* Submit */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Saving…
          </div>
        ) : (
          "Complete Setup"
        )}
      </Button>
    </form>
  );
}
