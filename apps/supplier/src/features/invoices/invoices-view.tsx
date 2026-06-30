"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@pbss/ui";
import type { SupplierInvoice } from "@pbss/types";
import { InvoicesTable } from "./invoices-table";
import { SubmitInvoiceDialog } from "./submit-invoice-dialog";

export interface InvoicesViewProps {
  data: SupplierInvoice[];
  openNew?: boolean;
  defaultPo?: string;
}

export function InvoicesView({ data, openNew = false, defaultPo }: InvoicesViewProps) {
  const [open, setOpen] = useState(openNew);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <Plus /> Submit invoice
        </Button>
      </div>

      <InvoicesTable data={data} />

      <SubmitInvoiceDialog open={open} onOpenChange={setOpen} defaultPo={defaultPo} />
    </div>
  );
}
