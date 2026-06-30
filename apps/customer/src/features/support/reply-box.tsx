"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Button,
  Textarea,
  toast,
} from "@pbss/ui";
import { formatDateTime, initials } from "@pbss/lib";
import type { TicketMessage } from "@pbss/types";

export function ReplyBox({
  authorName,
  resolved,
}: {
  authorName: string;
  resolved: boolean;
}) {
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [replies, setReplies] = useState<TicketMessage[]>([]);

  function send() {
    if (!body.trim()) return;
    setSending(true);
    setTimeout(() => {
      const reply: TicketMessage = {
        id: `local-${Date.now()}`,
        author: authorName,
        authorRole: "customer",
        body: body.trim(),
        timestamp: new Date().toISOString(),
      };
      setReplies((prev) => [...prev, reply]);
      setBody("");
      setSending(false);
      toast.success("Reply sent", {
        description: "Your message has been added to the ticket thread.",
      });
    }, 700);
  }

  return (
    <div className="space-y-4">
      {replies.map((reply) => (
        <div key={reply.id} className="flex justify-end gap-3">
          <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
            <p className="whitespace-pre-wrap">{reply.body}</p>
            <p className="mt-1 text-[0.6875rem] text-primary-foreground/70">
              {reply.author} · {formatDateTime(reply.timestamp)}
            </p>
          </div>
          <Avatar className="size-8 shrink-0">
            <AvatarFallback className="text-xs">{initials(reply.author)}</AvatarFallback>
          </Avatar>
        </div>
      ))}

      {resolved ? (
        <p className="rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2.5 text-center text-xs text-muted-foreground">
          This ticket has been resolved. Raise a new ticket if you need further assistance.
        </p>
      ) : (
        <div className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-soft">
          <Textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write a reply to the CSE support team…"
            rows={3}
          />
          <div className="flex justify-end">
            <Button onClick={send} loading={sending} disabled={!body.trim()}>
              {!sending && <Send />} Send reply
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
