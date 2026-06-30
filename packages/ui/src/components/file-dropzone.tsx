"use client";

import * as React from "react";
import { CheckCircle2, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { formatBytes } from "@pbss/lib";
import { cn } from "../lib/utils";

export interface MockUploadedFile {
  id: string;
  name: string;
  size: number;
  status: "uploading" | "done";
  progress: number;
}

export interface FileDropzoneProps {
  label?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  value?: MockUploadedFile[];
  onChange?: (files: MockUploadedFile[]) => void;
  className?: string;
  /** Used to generate stable mock ids without Math.random in render. */
  idPrefix?: string;
}

/**
 * Premium drag-and-drop zone with a *simulated* upload progress animation.
 * No real network — files never leave the browser (prototype).
 */
function FileDropzone({
  label = "Upload file",
  hint = "PDF or JPEG up to 5MB",
  accept = "application/pdf,image/jpeg",
  multiple = false,
  maxSizeMb = 5,
  value,
  onChange,
  className,
  idPrefix = "file",
}: FileDropzoneProps) {
  const [internal, setInternal] = React.useState<MockUploadedFile[]>([]);
  const files = value ?? internal;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const counter = React.useRef(0);
  const timers = React.useRef<ReturnType<typeof setInterval>[]>([]);

  const update = React.useCallback(
    (next: MockUploadedFile[]) => {
      if (!value) setInternal(next);
      onChange?.(next);
    },
    [value, onChange],
  );
  const filesRef = React.useRef(files);
  filesRef.current = files;

  React.useEffect(
    () => () => timers.current.forEach(clearInterval),
    [],
  );

  function simulate(file: MockUploadedFile) {
    const id = setInterval(() => {
      const current = filesRef.current.find((f) => f.id === file.id);
      if (!current) return clearInterval(id);
      const nextProgress = Math.min(100, current.progress + 12);
      const next = filesRef.current.map((f) =>
        f.id === file.id
          ? {
              ...f,
              progress: nextProgress,
              status: nextProgress >= 100 ? ("done" as const) : ("uploading" as const),
            }
          : f,
      );
      update(next);
      if (nextProgress >= 100) clearInterval(id);
    }, 180);
    timers.current.push(id);
  }

  function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setError(null);
    const incoming: MockUploadedFile[] = [];
    for (const f of Array.from(list)) {
      if (f.size > maxSizeMb * 1024 * 1024) {
        setError(`${f.name} exceeds the ${maxSizeMb}MB limit.`);
        continue;
      }
      counter.current += 1;
      incoming.push({
        id: `${idPrefix}-${counter.current}`,
        name: f.name,
        size: f.size,
        status: "uploading",
        progress: 0,
      });
    }
    if (!incoming.length) return;
    const next = multiple ? [...files, ...incoming] : incoming;
    update(next);
    incoming.forEach(simulate);
  }

  function remove(id: string) {
    update(files.filter((f) => f.id !== id));
  }

  return (
    <div className={cn("space-y-3", className)}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
          dragging
            ? "border-primary bg-primary/5"
            : "border-border bg-card/50 hover:border-primary/40 hover:bg-accent/40",
        )}
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <UploadCloud className="size-5" />
        </span>
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">
          Drag &amp; drop or click to browse · {hint}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </button>

      {error && <p className="text-xs text-destructive">{error}</p>}

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <FileText className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {file.name}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  {file.status === "uploading" ? (
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-200"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      {formatBytes(file.size)}
                    </span>
                  )}
                </div>
              </div>
              {file.status === "uploading" ? (
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
              ) : (
                <CheckCircle2 className="size-4.5 text-success" />
              )}
              <button
                type="button"
                onClick={() => remove(file.id)}
                className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label={`Remove ${file.name}`}
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { FileDropzone };
