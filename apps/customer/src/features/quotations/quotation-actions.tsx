"use client";

import { useState } from "react";
import { CheckCircle2, ThumbsDown, ThumbsUp, XCircle } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  ConfirmDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  StatusBadge,
  Textarea,
  toast,
} from "@pbss/ui";
import { formatDate } from "@pbss/lib";
import type { SalesQuotation, SalesQuotationStatus } from "@pbss/types";

export function QuotationActions({ quotation }: { quotation: SalesQuotation }) {
  const [status, setStatus] = useState<SalesQuotationStatus>(quotation.status);
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const decided = status === "Approved" || status === "Rejected";
  const expired = status === "Expired";

  function approve() {
    setLoading(true);
    setTimeout(() => {
      setStatus("Approved");
      setLoading(false);
      setApproveOpen(false);
      toast.success("Quotation approved", {
        description: `${quotation.number} has been digitally confirmed.`,
      });
    }, 700);
  }

  function reject() {
    if (!reason.trim()) {
      toast.error("A reason is required to reject this quotation.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setStatus("Rejected");
      setLoading(false);
      setRejectOpen(false);
      toast.success("Quotation rejected", {
        description: `${quotation.number} has been declined and the Exchange notified.`,
      });
    }, 700);
  }

  if (decided) {
    const approved = status === "Approved";
    return (
      <Card>
        <CardContent className="flex items-start gap-3 p-5">
          <span
            className={
              approved
                ? "flex size-9 items-center justify-center rounded-lg bg-success-subtle text-success-foreground"
                : "flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive"
            }
          >
            {approved ? <CheckCircle2 className="size-4.5" /> : <XCircle className="size-4.5" />}
          </span>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium">
                {approved ? "Quotation approved" : "Quotation rejected"}
              </p>
              <StatusBadge status={status} />
            </div>
            <p className="text-sm text-muted-foreground">
              {approved
                ? "You have digitally confirmed this quotation. The Exchange will proceed to raise a sales order."
                : "You have declined this quotation. The Exchange has been notified of your decision."}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (expired) {
    return (
      <Card>
        <CardContent className="flex items-start gap-3 p-5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <XCircle className="size-4.5" />
          </span>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium">Quotation expired</p>
              <StatusBadge status={status} />
            </div>
            <p className="text-sm text-muted-foreground">
              This quotation lapsed on {formatDate(quotation.validUntil)} and can no longer be
              actioned. Please contact the Exchange for a fresh quotation.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium">Your decision</p>
            <p className="text-sm text-muted-foreground">
              Approving digitally confirms acceptance of this quotation. Valid until{" "}
              {formatDate(quotation.validUntil)}.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" onClick={() => setRejectOpen(true)}>
              <ThumbsDown /> Reject
            </Button>
            <Button onClick={() => setApproveOpen(true)}>
              <ThumbsUp /> Approve
            </Button>
          </div>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve quotation"
        description={`Digitally confirm acceptance of ${quotation.number}? This authorises the Exchange to proceed with a sales order.`}
        confirmLabel="Confirm approval"
        loading={loading}
        onConfirm={approve}
      />

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reject quotation</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting {quotation.number}. This will be shared with
              the Exchange.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="rejection-reason">Reason for rejection</Label>
            <Textarea
              id="rejection-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Pricing exceeds approved budget for this engagement…"
              rows={4}
              required
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              loading={loading}
              onClick={reject}
              disabled={!reason.trim()}
            >
              Submit rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
