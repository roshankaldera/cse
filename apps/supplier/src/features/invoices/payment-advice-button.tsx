"use client";

import { FileDown } from "lucide-react";
import { Button, toast } from "@pbss/ui";

export function PaymentAdviceButton({ reference }: { reference: string }) {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Payment advice generated", {
          description: `A payment advice for ${reference} has been prepared for download.`,
        })
      }
    >
      <FileDown /> View Payment Advice
    </Button>
  );
}
