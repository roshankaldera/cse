"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FileDropzone,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Separator,
  Textarea,
  toast,
} from "@pbss/ui";
import { formatMoney, formatNumber } from "@pbss/lib";
import type { RfxEvent } from "@pbss/types";

const schema = z.object({
  lines: z.array(
    z.object({
      rfxLineId: z.string(),
      unitPrice: z.coerce.number().nonnegative("Enter a valid unit price"),
    }),
  ),
  deliveryLeadTimeDays: z.coerce
    .number()
    .int("Whole days only")
    .positive("Enter the lead time in days"),
  validUntil: z.string().min(1, "Select a validity date"),
  remarks: z.string().optional(),
});

type QuotationValues = z.infer<typeof schema>;

export function QuotationForm({ rfx }: { rfx: RfxEvent }) {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<QuotationValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      lines: rfx.lines.map((line) => ({ rfxLineId: line.id, unitPrice: 0 })),
      deliveryLeadTimeDays: 14,
      validUntil: "2026-09-30",
      remarks: "",
    },
  });

  const watchedLines = form.watch("lines");
  const total = rfx.lines.reduce((sum, line, i) => {
    const unitPrice = Number(watchedLines?.[i]?.unitPrice ?? 0);
    return sum + (Number.isFinite(unitPrice) ? unitPrice * line.quantity : 0);
  }, 0);

  function onSubmit(_values: QuotationValues) {
    toast.success("Quotation submitted", {
      description: `Your quotation for ${rfx.reference} (${formatMoney(total)}) has been received.`,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-success-subtle text-success">
            <CheckCircle2 className="size-6" />
          </span>
          <div className="space-y-1">
            <h3 className="text-base font-semibold">Quotation submitted</h3>
            <p className="max-w-md text-sm text-muted-foreground">
              Your response to {rfx.reference} has been recorded with a total quoted value of{" "}
              <span className="font-medium text-foreground">{formatMoney(total)}</span>. The
              Exchange procurement team will review and notify you of the outcome.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Line pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {rfx.lines.map((line, i) => {
                const unitPrice = Number(watchedLines?.[i]?.unitPrice ?? 0);
                const lineTotal = Number.isFinite(unitPrice)
                  ? unitPrice * line.quantity
                  : 0;
                return (
                  <div
                    key={line.id}
                    className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[1fr_auto_auto]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{line.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {line.itemCode} · {formatNumber(line.quantity)} {line.uom}
                      </p>
                    </div>
                    <FormField
                      control={form.control}
                      name={`lines.${i}.unitPrice`}
                      render={({ field }) => (
                        <FormItem className="w-full sm:w-48">
                          <FormLabel className="text-xs">Unit price (LKR)</FormLabel>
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
                    <div className="flex flex-col justify-end sm:w-40 sm:text-right">
                      <span className="text-xs text-muted-foreground">Line total</span>
                      <span className="text-sm font-medium tabular-nums">
                        {formatMoney(lineTotal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <Separator />

            <div className="flex items-center justify-between rounded-lg bg-accent/40 px-4 py-3">
              <span className="text-sm font-medium">Total Quoted Value</span>
              <span className="text-lg font-semibold tabular-nums">{formatMoney(total)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Commercial terms</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="deliveryLeadTimeDays"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Delivery lead time (days)</FormLabel>
                  <FormControl>
                    <Input type="number" min={1} className="tabular-nums" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="validUntil"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quotation validity</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Proposal documents</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-medium">Technical proposal</p>
              <FileDropzone
                idPrefix="tech"
                label="Upload technical proposal"
                hint="PDF up to 5MB"
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Commercial proposal</p>
              <FileDropzone
                idPrefix="comm"
                label="Upload commercial proposal"
                hint="PDF up to 5MB"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="remarks"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Remarks</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder="Add any clarifications, assumptions or exceptions to your quotation…"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button type="submit" loading={form.formState.isSubmitting}>
            <Send /> Submit quotation
          </Button>
        </div>
      </form>
    </Form>
  );
}
