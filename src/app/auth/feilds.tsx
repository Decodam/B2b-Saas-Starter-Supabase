"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { createSupaClient } from "@/lib/supabase/client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const GENERIC_DOMAINS = [
  //"gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "protonmail.com",
  "icloud.com",
  "aol.com",
];

export default function LoginFields() {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createSupaClient();

  const isCorporateEmail = () => {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1].toLowerCase();
    return !GENERIC_DOMAINS.includes(domain);
  };

  const OTP_LENGTH = 8; // ⭐ your requirement: 8-digit codes

  // STEP 1 — SEND OTP
  async function handleSendOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true, // ⭐ auto-create users
      },
    });

    if (error) {
      console.log("error", error)
      setErrorMsg("Couldn't send login code. Try again.");
      setLoading(false);
      return;
    }

    setOtpSent(true);
    setLoading(false);
  }

  // STEP 2 — VERIFY OTP
  async function handleVerifyOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otpValue,
      type: "email",
    });

    if (error) {
      setErrorMsg("Incorrect code. Try again.");
      setLoading(false);
      return;
    }

    window.location.href = "/";
  }

  // ========================================================
  //      STEP 1: ENTER EMAIL
  // ========================================================
  if (!otpSent) {
    return (
      <>
        <h1 className="mb-1 mt-4 text-xl font-semibold">Continue with Email</h1>
        <p>Enter your company email to get a login code.</p>
        <form onSubmit={handleSendOtp} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="block text-sm">
              Company Email
            </Label>

            <Input
              placeholder="e.g. john@acme.com"
              type="email"
              required
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={
                !isCorporateEmail() && email.length > 3
                  ? "border-destructive"
                  : ""
              }
            />

            {!isCorporateEmail() && email.length > 3 && (
              <p className="text-xs text-destructive">
                Please use your company email (no Gmail, Outlook, etc.)
              </p>
            )}
          </div>

          {errorMsg && (
            <p className="text-sm text-destructive text-center">{errorMsg}</p>
          )}

          <Button
            className="w-full"
            type="submit"
            disabled={loading || !isCorporateEmail()}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Send Login Code"
            )}
          </Button>
        </form>
      </>
    );
  }

  // ========================================================
  //      STEP 2: ENTER OTP
  // ========================================================
  return (
    <>
      <h1 className="mb-1 mt-4 text-xl font-semibold">Enter Login Code</h1>
      <p>Mail sent to <span className="italic">{email}</span></p>

      <form onSubmit={handleVerifyOtp} className="space-y-6 text-center">
        <div className="flex justify-center">
          <InputOTP
            maxLength={OTP_LENGTH}
            value={otpValue}
            onChange={(value) => setOtpValue(value)}
          >
            <InputOTPGroup>
              {[...Array(OTP_LENGTH)].map((_, i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        {errorMsg && (
          <p className="text-sm text-destructive text-center">{errorMsg}</p>
        )}

        <Button
          className="w-full"
          type="submit"
          disabled={loading || otpValue.length < OTP_LENGTH}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            `Verify Code`
          )}
        </Button>

        <button
          type="button"
          className="text-xs text-muted-foreground underline"
          onClick={() => {
            setOtpSent(false);
            setOtpValue("");
          }}
        >
          Change email
        </button>
      </form>
    </>
  );
}
