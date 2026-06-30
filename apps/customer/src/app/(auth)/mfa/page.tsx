"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Smartphone } from "lucide-react";
import { Button, cn, toast } from "@pbss/ui";
import { currentCustomer } from "@pbss/mock-data/customer";

const LENGTH = 6;

export default function MfaPage() {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(Array(LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const complete = code.every((d) => d !== "");

  function setDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setCode((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < LENGTH - 1) inputs.current[index + 1]?.focus();
  }

  function onKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH).split("");
    if (!digits.length) return;
    const next = Array(LENGTH).fill("");
    digits.forEach((d, i) => (next[i] = d));
    setCode(next);
    inputs.current[Math.min(digits.length, LENGTH - 1)]?.focus();
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) return;
    setLoading(true);
    setTimeout(() => {
      toast.success("Identity verified", { description: "Welcome to the CSE Customer Portal." });
      router.push("/");
    }, 900);
  }

  function resend() {
    toast.success("Code resent", {
      description: "A new 6-digit code has been dispatched via the SMS gateway.",
    });
  }

  return (
    <div>
      <div className="mb-8 space-y-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <ShieldCheck className="size-5.5" />
        </span>
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight">
            Multi-factor authentication
          </h2>
          <p className="text-sm text-muted-foreground">
            Enter the 6-digit verification code sent to the mobile number on file
            for{" "}
            <span className="font-medium text-foreground">
              {currentCustomer.companyName}
            </span>
            .
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="flex justify-between gap-2" onPaste={onPaste}>
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={digit}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              autoFocus={i === 0}
              className={cn(
                "h-14 w-full rounded-md border border-input bg-card text-center text-xl font-semibold tabular-nums shadow-sm transition-colors outline-none",
                "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
              )}
            />
          ))}
        </div>

        <Button type="submit" className="w-full" loading={loading} disabled={!complete}>
          Verify and continue
          {!loading && <ArrowRight />}
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-center">
        <Button variant="ghost" size="sm" onClick={resend}>
          <Smartphone /> Resend code via SMS
        </Button>
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Codes are delivered through the CSE SMS gateway and expire after 5 minutes.
      </p>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        <Link
          href="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Return to sign in
        </Link>
      </p>
    </div>
  );
}
