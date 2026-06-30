import Link from "next/link";
import { Building2, FileCheck, ShieldCheck } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 0, transparent 45%), radial-gradient(circle at 80% 60%, white 0, transparent 40%)",
          }}
        />
        <div className="relative flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <Building2 className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">CSE Customer Portal</p>
            <p className="text-xs text-primary-foreground/70">
              Colombo Stock Exchange
            </p>
          </div>
        </div>

        <div className="relative space-y-6">
          <h1 className="max-w-md text-3xl font-semibold leading-tight tracking-tight">
            Self-service for every listed company on the Exchange.
          </h1>
          <ul className="space-y-3 text-sm text-primary-foreground/85">
            {[
              { icon: FileCheck, text: "Review and approve quotations, then track orders to delivery" },
              { icon: ShieldCheck, text: "Settle invoices, advance payments and proof of payment securely" },
              { icon: Building2, text: "Raise support tickets and post-project inquiries with the CSE team" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-primary-foreground/60">
          © 2026 Colombo Stock Exchange. Prototype for demonstration.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">
          {children}
          <p className="mt-8 text-center text-xs text-muted-foreground lg:hidden">
            © 2026 Colombo Stock Exchange.{" "}
            <Link href="/" className="underline-offset-4 hover:underline">
              Back to portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
