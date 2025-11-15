"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const GENERIC_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "protonmail.com",
  "icloud.com",
  "aol.com",
];

export default function SignupFields() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  // Validate corporate email
  const isCorporateEmail = () => {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1].toLowerCase();
    return !GENERIC_DOMAINS.includes(domain);
  };

  // Password strength calculation
  const calcStrength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;
    return score;
  }, [password]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {/* NAME ROW */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="block text-sm">
              First Name
            </Label>
            <Input
              id="firstName"
              name="firstName"
              placeholder="John"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName" className="block text-sm">
              Last Name
            </Label>
            <Input id="lastName" name="lastName" placeholder="Doe" required />
          </div>
        </div>

        {/* EMAIL */}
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
              !isCorporateEmail() && email.length > 3 ? "border-red-500" : ""
            }
          />
          {!isCorporateEmail() && email.length > 3 && (
            <p className="text-xs text-red-500">
              Please use your company email (no Gmail, Outlook, etc.)
            </p>
          )}
        </div>

        {/* PASSWORD */}
        {isCorporateEmail() && (
          <>
            <div className="space-y-2 mt-4">
              <Label htmlFor="password" className="block text-sm">
                Password
              </Label>

              <InputGroup>
                <InputGroupInput
                  id="password"
                  name="password"
                  type={showPass1 ? "text" : "password"}
                  placeholder="Create password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    onClick={() => setShowPass1((p) => !p)}
                  >
                    {showPass1 ? <EyeOff size={16} /> : <Eye size={16} />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>

              {/* Password Strength */}
              {password.length > 0 && (
                <div className="space-y-1">
                  <Progress value={calcStrength} className="h-1.5" />
                  <p className="text-xs text-muted-foreground">
                    {calcStrength < 50
                      ? "Weak"
                      : calcStrength < 75
                      ? "Moderate"
                      : "Strong"}
                  </p>
                </div>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            {password.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="block text-sm">
                  Confirm Password
                </Label>

                <InputGroup>
                  <InputGroupInput
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPass2 ? "text" : "password"}
                    placeholder="Re-enter password"
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                  />

                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      type="button"
                      onClick={() => setShowPass2((p) => !p)}
                    >
                      {showPass2 ? <EyeOff size={16} /> : <Eye size={16} />}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>

                {confirm.length > 0 && confirm !== password && (
                  <p className="text-xs text-red-500">
                    Passwords do not match.
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <Button className="w-full">Continue</Button>
    </div>
  );
}
