import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { Button } from "@pbss/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Compass className="size-7" />
      </span>
      <p className="mt-6 text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        The page you are looking for doesn&apos;t exist or may have been moved. Let&apos;s get you
        back to your portal.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">
          <Home /> Back to dashboard
        </Link>
      </Button>
    </div>
  );
}
