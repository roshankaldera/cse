"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Send } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  FileDropzone,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Label,
  PageHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  toast,
} from "@pbss/ui";
import { salesOrders } from "@pbss/mock-data/customer";

const INQUIRY_TYPES = [
  "Technical Support",
  "Billing/Invoicing",
  "Corporate Disclosures",
  "Listing Compliance",
  "Fee Disputes",
  "Post-Project",
] as const;

const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;

const schema = z.object({
  type: z.enum(INQUIRY_TYPES, { required_error: "Select an inquiry type." }),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  relatedProject: z.string().optional(),
  priority: z.enum(PRIORITIES, { required_error: "Select a priority." }),
  description: z.string().min(20, "Please describe your inquiry in at least 20 characters."),
});

type FormValues = z.infer<typeof schema>;

export default function NewTicketPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: "",
      relatedProject: "",
      description: "",
    },
  });

  function onSubmit() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Ticket raised", {
        description: "Your inquiry has been submitted to the CSE support team.",
      });
      router.push("/support");
    }, 900);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/support">Support Tickets</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>New ticket</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Raise a new ticket"
        description="Submit a support request or post-project inquiry. Our team typically responds within one business day."
        actions={
          <Button variant="outline" asChild>
            <Link href="/support">
              <ArrowLeft /> Back
            </Link>
          </Button>
        }
      />

      <Card className="max-w-3xl">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Inquiry type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {INQUIRY_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a priority" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PRIORITIES.map((p) => (
                            <SelectItem key={p} value={p}>
                              {p}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="Brief summary of your inquiry" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="relatedProject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Related project / contract</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Optional — link to an order or project" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {salesOrders.map((o) => (
                          <SelectItem key={o.id} value={o.number}>
                            {o.number} — {o.lines[0]?.description ?? "Order"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Linking a project helps us route post-project inquiries faster.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Describe the issue or request in detail…"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <Label>Attachment</Label>
                <FileDropzone
                  idPrefix="ticket-attachment"
                  label="Attach supporting files"
                  hint="PDF, JPEG or PNG up to 5MB"
                  accept="application/pdf,image/jpeg,image/png"
                  multiple
                />
                <p className="text-xs text-muted-foreground">
                  Optionally attach screenshots, logs or documents that support your inquiry.
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" asChild>
                  <Link href="/support">Cancel</Link>
                </Button>
                <Button type="submit" loading={loading}>
                  {!loading && <Send />} Submit ticket
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
