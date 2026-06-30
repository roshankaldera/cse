"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../command";

export interface CommandAction {
  id: string;
  label: string;
  group: string;
  icon?: LucideIcon;
  href?: string;
  keywords?: string;
  onSelect?: () => void;
}

const CommandPaletteContext = React.createContext<{
  open: () => void;
} | null>(null);

export function useCommandPalette() {
  const ctx = React.useContext(CommandPaletteContext);
  if (!ctx)
    throw new Error("useCommandPalette must be used within <CommandPaletteProvider>");
  return ctx;
}

export function CommandPaletteProvider({
  actions,
  children,
}: {
  actions: CommandAction[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const groups = React.useMemo(() => {
    const map = new Map<string, CommandAction[]>();
    for (const a of actions) {
      const list = map.get(a.group) ?? [];
      list.push(a);
      map.set(a.group, list);
    }
    return Array.from(map.entries());
  }, [actions]);

  const run = (action: CommandAction) => {
    setOpen(false);
    if (action.onSelect) action.onSelect();
    else if (action.href) router.push(action.href);
  };

  return (
    <CommandPaletteContext.Provider value={{ open: () => setOpen(true) }}>
      {children}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages, records, actions…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {groups.map(([group, list], gi) => (
            <React.Fragment key={group}>
              {gi > 0 && <CommandSeparator />}
              <CommandGroup heading={group}>
                {list.map((action) => {
                  const Icon = action.icon ?? ArrowRight;
                  return (
                    <CommandItem
                      key={action.id}
                      value={`${action.label} ${action.keywords ?? ""}`}
                      onSelect={() => run(action)}
                    >
                      <Icon className="size-4 text-muted-foreground" />
                      {action.label}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </React.Fragment>
          ))}
        </CommandList>
      </CommandDialog>
    </CommandPaletteContext.Provider>
  );
}
