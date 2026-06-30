"use client";

import { useState } from "react";
import { Banknote, Building2, Info, Mail, MapPin, Pencil, Phone, Star } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  PageHeader,
  Separator,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  toast,
} from "@pbss/ui";
import { initials } from "@pbss/lib";
import {
  currentSupplier,
  supplierAddresses,
  supplierBanking,
  supplierContacts,
} from "@pbss/mock-data/supplier";

export default function ProfilePage() {
  const [telephone1, setTelephone1] = useState(currentSupplier.telephone1);
  const [telephone2, setTelephone2] = useState(currentSupplier.telephone2 ?? "");
  const [mobile, setMobile] = useState(currentSupplier.mobile ?? "");
  const [email, setEmail] = useState(currentSupplier.email);
  const [website, setWebsite] = useState(currentSupplier.website ?? "");

  function saveGeneral(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Profile updated", {
      description: "Your supplier master details have been saved.",
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Company Profile</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Company Profile"
        description="Manage your supplier master record, contacts, addresses and banking details."
      />

      <div className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground inline-flex items-center gap-2">
        <Info className="size-3.5 shrink-0" />
        Updates are limited to SAP B1 Supplier Master fields.
      </div>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="contacts">Contact Persons</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
          <TabsTrigger value="banking">Payment Terms &amp; Banking</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="pt-4">
          <form onSubmit={saveGeneral}>
            <Card>
              <CardHeader>
                <CardTitle>Supplier master</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="size-12">
                    <AvatarFallback>{initials(currentSupplier.legalName)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-base font-semibold">{currentSupplier.legalName}</p>
                      <StatusBadge tone="info" dot={false}>
                        {currentSupplier.code}
                      </StatusBadge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {currentSupplier.category} · <StatusBadge status={currentSupplier.status} />
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="legalName">Legal name</Label>
                    <Input id="legalName" value={currentSupplier.legalName} readOnly disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brn">Business registration no</Label>
                    <Input id="brn" value={currentSupplier.brn} readOnly disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone1">Telephone 1</Label>
                    <Input
                      id="telephone1"
                      value={telephone1}
                      onChange={(e) => setTelephone1(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone2">Telephone 2</Label>
                    <Input
                      id="telephone2"
                      value={telephone2}
                      onChange={(e) => setTelephone2(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile</Label>
                    <Input
                      id="mobile"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit">Save changes</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="contacts" className="pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {supplierContacts.map((contact) => (
              <Card key={contact.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {initials(`${contact.firstName} ${contact.lastName}`)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="flex items-center gap-2 text-sm font-medium">
                          {contact.firstName} {contact.lastName}
                          {contact.isPrimary && (
                            <span className="inline-flex items-center gap-1 text-xs text-primary">
                              <Star className="size-3 fill-current" /> Primary
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">{contact.position}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() =>
                        toast.success("Edit contact", {
                          description: `Editing ${contact.firstName} ${contact.lastName}.`,
                        })
                      }
                      aria-label="Edit contact"
                    >
                      <Pencil />
                    </Button>
                  </div>
                  <Separator />
                  <div className="space-y-1.5 text-sm">
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="size-3.5" /> {contact.email}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="size-3.5" /> {contact.phone}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="addresses" className="pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supplierAddresses.map((address) => (
              <Card key={address.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <MapPin className="size-4" />
                      </span>
                      {address.type}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() =>
                        toast.success("Edit address", {
                          description: `Editing ${address.type} address.`,
                        })
                      }
                      aria-label="Edit address"
                    >
                      <Pencil />
                    </Button>
                  </div>
                  <Separator />
                  <address className="text-sm not-italic text-muted-foreground">
                    {address.street}
                    {address.block ? <><br />{address.block}</> : null}
                    <br />
                    {address.city} {address.zipCode}
                    <br />
                    {address.country}
                  </address>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="banking" className="space-y-4 pt-4">
          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Building2 className="size-4.5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Payment terms</p>
                <p className="text-sm font-medium">Net 30 days from invoice approval</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {supplierBanking.map((bank) => (
              <Card key={bank.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Banknote className="size-4" />
                      </span>
                      {bank.bankName}
                    </span>
                    {bank.isPrimary && (
                      <span className="inline-flex items-center gap-1 text-xs text-primary">
                        <Star className="size-3 fill-current" /> Primary
                      </span>
                    )}
                  </div>
                  <Separator />
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Account name</dt>
                      <dd className="font-medium text-right">{bank.accountName}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Account number</dt>
                      <dd className="font-medium tabular-nums">{bank.accountNumber}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Branch code</dt>
                      <dd className="font-medium tabular-nums">{bank.branchCode}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
