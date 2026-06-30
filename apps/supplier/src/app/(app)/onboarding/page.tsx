"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building2, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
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
  PageHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  toast,
} from "@pbss/ui";
import type { BusinessCategory } from "@pbss/types";

const CATEGORIES: BusinessCategory[] = [
  "IT Hardware",
  "Software Services",
  "Office Stationery",
  "Consultation",
  "Office Logistics & Transport",
  "Facilities & Maintenance",
  "Professional Services",
];

const schema = z.object({
  tin: z.string().min(2, "Enter your TIN"),
  vat: z.string().optional(),
  category: z.string().min(1, "Select a business category"),
  street: z.string().min(2, "Enter your street address"),
  city: z.string().min(2, "Enter your city"),
  zipCode: z.string().min(2, "Enter your postal code"),
  certExpiry: z.string().optional(),
});

type OnboardingValues = z.infer<typeof schema>;

const STEPS = [
  { key: "details", label: "Business details", icon: Building2 },
  { key: "documents", label: "Documents", icon: FileCheck2 },
  { key: "review", label: "Review & submit", icon: ShieldCheck },
];

export default function OnboardingPage() {
  const router = useRouter();
  const form = useForm<OnboardingValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      tin: "987654321-0000",
      vat: "134567890-7000",
      category: "Office Logistics & Transport",
      street: "No. 45, Galle Road",
      city: "Colombo",
      zipCode: "00300",
      certExpiry: "2027-01-21",
    },
  });

  function onSubmit() {
    toast.success("Onboarding submitted", {
      description: "Your registration is now pending review by the Exchange.",
    });
    router.push("/");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supplier onboarding"
        title="Complete your registration"
        description="Provide your statutory details and supporting documents to activate your account."
      />

      <ol className="flex flex-wrap items-center gap-3">
        {STEPS.map((step, i) => (
          <li key={step.key} className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
              <span className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <step.icon className="size-3.5" />
              </span>
              <span className="text-sm font-medium">{step.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <span className="h-px w-6 bg-border" aria-hidden />
            )}
          </li>
        ))}
      </ol>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="tin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Taxpayer Identification Number (TIN)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>VAT number (optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Primary business category</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator className="sm:col-span-2" />
              <p className="text-sm font-medium sm:col-span-2">Corporate address</p>

              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Street address</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="zipCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal code</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Document upload</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium">Business Registration Certificate</p>
                <FileDropzone idPrefix="brc" label="Upload BR certificate" hint="PDF up to 5MB" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">TIN / VAT Certificate</p>
                <FileDropzone idPrefix="tinvat" label="Upload TIN/VAT certificate" hint="PDF up to 5MB" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Form 20 / Form 40</p>
                <FileDropzone idPrefix="form20" label="Upload Form 20/40" hint="PDF up to 5MB" />
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium">Certifications &amp; Licenses</p>
                <FileDropzone
                  idPrefix="certs"
                  label="Upload certifications & licenses"
                  hint="PDF up to 5MB"
                  multiple
                />
                <FormField
                  control={form.control}
                  name="certExpiry"
                  render={({ field }) => (
                    <FormItem className="max-w-xs">
                      <FormLabel>Certification expiry date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-end gap-3">
            <Button type="submit" loading={form.formState.isSubmitting}>
              <CheckCircle2 /> Submit for review
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
