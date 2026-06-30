"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-popover group-[.toaster]:text-popover-foreground group-[.toaster]:border-border group-[.toaster]:shadow-raised group-[.toaster]:rounded-md",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          error:
            "group-[.toaster]:bg-destructive group-[.toaster]:text-destructive-foreground group-[.toaster]:border-transparent",
          success:
            "group-[.toaster]:bg-success-subtle group-[.toaster]:text-success-foreground group-[.toaster]:border-transparent",
          warning:
            "group-[.toaster]:bg-warning-subtle group-[.toaster]:text-warning-foreground group-[.toaster]:border-transparent",
          info: "group-[.toaster]:bg-info-subtle group-[.toaster]:text-info-foreground group-[.toaster]:border-transparent",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
