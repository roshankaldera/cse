"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FileDropzone,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from "@pbss/ui";
import { purchaseOrders } from "@pbss/mock-data/supplier";

const activePoNumbers = purchaseOrders
  .filter((p) => p.status === "Open" || p.status === "Partially Received")
  .map((p) => p.number);

const schema = z.object({
  poNumber: z.string().min(1, "Select the associated purchase order"),
  supplierInvoiceNumber: z.string().min(1, "Enter your invoice number"),
  invoiceDate: z.string().min(1, "Select the invoice date"),
  amount: z.coerce.number().positive("Enter the invoice amount"),
  tax: z.coerce.number().nonnegative("Enter the tax amount"),
});

type InvoiceValues = z.infer<typeof schema>;

export interface SubmitInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPo?: string;
}

export function SubmitInvoiceDialog({
  open,
  onOpenChange,
  defaultPo,
}: SubmitInvoiceDialogProps) {
  const form = useForm<InvoiceValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      poNumber: defaultPo && activePoNumbers.includes(defaultPo) ? defaultPo : "",
      supplierInvoiceNumber: "",
      invoiceDate: "2026-06-30",
      amount: 0,
      tax: 0,
    },
  });

  useEffect(() => {
    if (open && defaultPo && activePoNumbers.includes(defaultPo)) {
      form.setValue("poNumber", defaultPo);
    }
  }, [open, defaultPo, form]);

  function onSubmit(values: InvoiceValues) {
    toast.success("Invoice submitted", {
      description: `${values.supplierInvoiceNumber} against ${values.poNumber} has been submitted for approval.`,
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Submit an invoice</DialogTitle>
          <DialogDescription>
            Submit a digital A/P invoice against an open purchase order for approval.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="poNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Associated purchase order</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a PO number" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {activePoNumbers.map((po) => (
                        <SelectItem key={po} value={po}>
                          {po}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="supplierInvoiceNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supplier invoice number</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. INV-CL-9999" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="invoiceDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Invoice date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Invoice amount (LKR)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        step="0.01"
                        inputMode="decimal"
                        className="tabular-nums"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tax"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tax amount (LKR)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        step="0.01"
                        inputMode="decimal"
                        className="tabular-nums"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label>Digital invoice</Label>
              <FileDropzone
                idPrefix="invoice"
                label="Upload digital invoice"
                hint="PDF up to 5MB"
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={form.formState.isSubmitting}>
                Submit invoice
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
