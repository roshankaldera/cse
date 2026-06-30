"use client";

import { useState } from "react";
import { CheckCircle2, FileCheck, ShieldCheck, UploadCloud } from "lucide-react";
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
  EmptyState,
  FileDropzone,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  StatusBadge,
  toast,
} from "@pbss/ui";
import { formatDate, formatDateTime, formatMoney } from "@pbss/lib";
import type {
  AdvancePayment,
  AdvancePaymentStatus,
  PaymentMethod,
} from "@pbss/types";

const PAYMENT_METHODS: PaymentMethod[] = ["Bank Transfer", "Credit Card", "Cheque"];

function AdvancePaymentCard({ payment }: { payment: AdvancePayment }) {
  const [status, setStatus] = useState<AdvancePaymentStatus>(payment.status);
  const [ackOpen, setAckOpen] = useState(false);
  const [proofOpen, setProofOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [method, setMethod] = useState<PaymentMethod | "">("");
  const [transactionRef, setTransactionRef] = useState("");
  const [paymentDate, setPaymentDate] = useState("");

  function acknowledge() {
    setLoading(true);
    setTimeout(() => {
      setStatus("Acknowledged");
      setLoading(false);
      setAckOpen(false);
      toast.success("Request acknowledged", {
        description: `You have acknowledged ${payment.reference}. You can now submit payment proof.`,
      });
    }, 700);
  }

  function submitProof() {
    if (!method || !transactionRef.trim() || !paymentDate) {
      toast.error("Please complete the payment method, reference and date.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setStatus("Proof Submitted");
      setLoading(false);
      setProofOpen(false);
      toast.success("Payment proof submitted", {
        description: `Proof for ${payment.reference} is awaiting confirmation by the Exchange.`,
      });
    }, 800);
  }

  const confirmed = status === "Confirmed";

  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium">{payment.reference}</p>
            <p className="max-w-md text-sm text-muted-foreground">{payment.description}</p>
          </div>
          <StatusBadge status={status} />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Requested amount</p>
            <p className="text-xl font-semibold tabular-nums">
              {formatMoney(payment.requestedAmount)}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Requested {formatDate(payment.requestedAt)}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            {status === "Awaiting Acknowledgement" && (
              <Button onClick={() => setAckOpen(true)}>
                <ShieldCheck /> Acknowledge request
              </Button>
            )}
            {status === "Acknowledged" && (
              <Button onClick={() => setProofOpen(true)}>
                <UploadCloud /> Submit payment proof
              </Button>
            )}
            {status === "Proof Submitted" && (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <FileCheck className="size-4" /> Awaiting confirmation
              </span>
            )}
          </div>
        </div>

        {status === "Proof Submitted" && payment.proof && (
          <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm">
            <p className="font-medium">Submitted proof</p>
            <p className="text-muted-foreground">
              {payment.proof.method} · Ref {payment.proof.transactionRef} ·{" "}
              {formatDate(payment.proof.paymentDate)}
            </p>
          </div>
        )}

        {confirmed && (
          <div className="flex items-start gap-3 rounded-lg border border-success/30 bg-success-subtle px-4 py-3">
            <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" />
            <div className="text-sm">
              <p className="font-medium text-success-foreground">Payment confirmed</p>
              <p className="text-success-foreground/80">
                {payment.confirmedAt
                  ? `The Exchange confirmed receipt on ${formatDateTime(payment.confirmedAt)}.`
                  : "The Exchange has confirmed receipt of this advance payment."}
                {payment.proof &&
                  ` Paid via ${payment.proof.method} (Ref ${payment.proof.transactionRef}).`}
              </p>
            </div>
          </div>
        )}
      </CardContent>

      <ConfirmDialog
        open={ackOpen}
        onOpenChange={setAckOpen}
        title="Acknowledge advance request"
        description={`Confirm that you acknowledge the advance payment request ${payment.reference} for ${formatMoney(payment.requestedAmount)}. You will then be able to submit proof of payment.`}
        confirmLabel="Acknowledge"
        loading={loading}
        onConfirm={acknowledge}
      />

      <Dialog open={proofOpen} onOpenChange={setProofOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Submit payment proof</DialogTitle>
            <DialogDescription>
              Provide the payment details for {payment.reference} ·{" "}
              {formatMoney(payment.requestedAmount)}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Payment method</Label>
              <Select value={method} onValueChange={(v) => setMethod(v as PaymentMethod)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a method" />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_METHODS.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`txn-${payment.id}`}>Transaction / UTR reference</Label>
              <Input
                id={`txn-${payment.id}`}
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                placeholder="e.g. CEFT99824011293"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`date-${payment.id}`}>Payment date</Label>
              <Input
                id={`date-${payment.id}`}
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Upload payment proof</Label>
              <FileDropzone
                idPrefix={`proof-${payment.id}`}
                label="Attach payment receipt"
                hint="PDF or JPEG up to 5MB"
                accept="application/pdf,image/jpeg"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setProofOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={submitProof} loading={loading}>
              Submit proof
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export function AdvancePaymentsList({ data }: { data: AdvancePayment[] }) {
  if (data.length === 0) {
    return (
      <EmptyState
        icon={ShieldCheck}
        title="No advance payment requests"
        description="Advance payment requests raised by the Exchange will appear here."
      />
    );
  }
  return (
    <div className="grid gap-4">
      {data.map((payment) => (
        <AdvancePaymentCard key={payment.id} payment={payment} />
      ))}
    </div>
  );
}
