"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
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

export default function LoginFields() {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Validate corporate email (no generic providers)
  const isCorporateEmail = () => {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1].toLowerCase();
    return !GENERIC_DOMAINS.includes(domain);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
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

        {/* PASSWORD (only after corporate email) */}
        {isCorporateEmail() && (
          <div className="space-y-2 mt-4">
            <Label htmlFor="password" className="block text-sm">
              Password
            </Label>

            <InputGroup>
              <InputGroupInput
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                required
              />

              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        )}
      </div>

      <Button className="w-full">Continue</Button>
    </div>
  );
}
