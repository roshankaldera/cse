import type { RfxEvent } from "@pbss/types";

export const rfxEvents: RfxEvent[] = [
  {
    id: "rfx-rfq-2026-0142",
    reference: "RFQ-2026-0142",
    type: "RFQ",
    title: "Supply of Enterprise-Grade Networking Equipment",
    description:
      "Request for quotation covering core switches, firewalls and structured cabling for the CSE primary data centre refresh.",
    publishedAt: "2026-06-20T09:00:00Z",
    closingAt: "2026-07-08T16:00:00Z",
    status: "Invited",
    category: "IT Hardware",
    lines: [
      { id: "rfxl-0142-1", itemCode: "NET-FW-NGFW", description: "Next-Generation Firewall (HA pair)", quantity: 2, uom: "Unit" },
      { id: "rfxl-0142-2", itemCode: "NET-SW-CORE", description: "Core Layer-3 Switch, 48-port 10G", quantity: 4, uom: "Unit" },
      { id: "rfxl-0142-3", itemCode: "NET-CBL-CAT6A", description: "CAT6A Structured Cabling (per drop)", quantity: 120, uom: "Drop" },
    ],
  },
  {
    id: "rfx-rfq-2026-0138",
    reference: "RFQ-2026-0138",
    type: "RFQ",
    title: "Annual Office Stationery & Consumables Supply",
    description:
      "Framework quotation for the annual supply of office stationery and printer consumables across all CSE departments.",
    publishedAt: "2026-06-10T09:00:00Z",
    closingAt: "2026-07-02T16:00:00Z",
    status: "Draft Saved",
    category: "Office Stationery",
    lines: [
      { id: "rfxl-0138-1", itemCode: "STN-A4-80", description: "A4 Photocopy Paper 80gsm", quantity: 6000, uom: "Ream" },
      { id: "rfxl-0138-2", itemCode: "STN-TNR-MIX", description: "Assorted Toner Cartridges (annual)", quantity: 240, uom: "Unit" },
      { id: "rfxl-0138-3", itemCode: "STN-MISC", description: "General Stationery Bundle (monthly)", quantity: 12, uom: "Bundle" },
    ],
  },
  {
    id: "rfx-rfq-2026-0125",
    reference: "RFQ-2026-0125",
    type: "RFQ",
    title: "Provision of Document Archival & Logistics Services",
    description:
      "Quotation for secure offsite document archival, retrieval and inter-branch courier logistics for a 12-month term.",
    publishedAt: "2026-05-15T09:00:00Z",
    closingAt: "2026-06-05T16:00:00Z",
    status: "Submitted",
    category: "Office Logistics & Transport",
    lines: [
      { id: "rfxl-0125-1", itemCode: "LOG-ARCH-BOX", description: "Secure Archival Storage (per box / month)", quantity: 4000, uom: "Box-Month" },
      { id: "rfxl-0125-2", itemCode: "LOG-CRR-RTRV", description: "On-demand Retrieval & Courier", quantity: 200, uom: "Request" },
    ],
  },
  {
    id: "rfx-rfq-2026-0109",
    reference: "RFQ-2026-0109",
    type: "RFQ",
    title: "Supply of Ergonomic Office Furniture",
    description:
      "Quotation for ergonomic seating and height-adjustable desks for the CSE trading floor refurbishment.",
    publishedAt: "2026-04-02T09:00:00Z",
    closingAt: "2026-04-25T16:00:00Z",
    status: "Awarded",
    category: "Facilities & Maintenance",
    lines: [
      { id: "rfxl-0109-1", itemCode: "FAC-CHR-ERG", description: "Ergonomic Mesh Office Chairs", quantity: 120, uom: "Unit" },
      { id: "rfxl-0109-2", itemCode: "FAC-DSK-STD", description: "Height-Adjustable Standing Desks", quantity: 60, uom: "Unit" },
    ],
  },
  {
    id: "rfx-rfi-2026-0061",
    reference: "RFI-2026-0061",
    type: "RFI",
    title: "Market Information — Cloud Backup & DR Solutions",
    description:
      "Request for information on available cloud-based backup and disaster recovery solutions ahead of a formal procurement.",
    publishedAt: "2026-06-22T09:00:00Z",
    closingAt: "2026-07-15T16:00:00Z",
    status: "Invited",
    category: "Software Services",
    lines: [
      { id: "rfxl-0061-1", itemCode: "SW-BKP-CLOUD", description: "Cloud Backup Capacity (indicative, per TB/month)", quantity: 50, uom: "TB-Month" },
      { id: "rfxl-0061-2", itemCode: "SW-DR-RPO", description: "Disaster Recovery Service (RPO/RTO tiers)", quantity: 1, uom: "Solution" },
    ],
  },
  {
    id: "rfx-rfi-2026-0054",
    reference: "RFI-2026-0054",
    type: "RFI",
    title: "Capability Statement — Managed IT Support Services",
    description:
      "Information request seeking capability statements from vendors offering managed IT helpdesk and endpoint support.",
    publishedAt: "2026-05-28T09:00:00Z",
    closingAt: "2026-06-18T16:00:00Z",
    status: "Submitted",
    category: "Professional Services",
    lines: [
      { id: "rfxl-0054-1", itemCode: "SVC-MSP-DESK", description: "Managed Service Desk (per seat / month)", quantity: 400, uom: "Seat-Month" },
    ],
  },
  {
    id: "rfx-rfp-2026-0033",
    reference: "RFP-2026-0033",
    type: "RFP",
    title: "Implementation of Vendor Self-Service Procurement Portal",
    description:
      "Proposal for the design, build and maintenance of an integrated supplier self-service procurement portal with SAP B1 integration.",
    publishedAt: "2026-06-12T09:00:00Z",
    closingAt: "2026-07-20T16:00:00Z",
    status: "Draft Saved",
    category: "Software Services",
    lines: [
      { id: "rfxl-0033-1", itemCode: "SW-PORTAL-IMP", description: "Portal Implementation (fixed scope)", quantity: 1, uom: "Project" },
      { id: "rfxl-0033-2", itemCode: "SW-SAP-INT", description: "SAP B1 Integration Middleware", quantity: 1, uom: "Module" },
      { id: "rfxl-0033-3", itemCode: "SW-MNT-SLA", description: "Annual Maintenance & SLA Support", quantity: 3, uom: "Year" },
    ],
  },
  {
    id: "rfx-rfp-2026-0028",
    reference: "RFP-2026-0028",
    type: "RFP",
    title: "Facilities Management Services — CSE Head Office",
    description:
      "Proposal for integrated facilities management including HVAC, cleaning, security and preventive maintenance for the CSE head office tower.",
    publishedAt: "2026-03-05T09:00:00Z",
    closingAt: "2026-04-10T16:00:00Z",
    status: "Closed",
    category: "Facilities & Maintenance",
    lines: [
      { id: "rfxl-0028-1", itemCode: "FAC-IFM-FULL", description: "Integrated Facilities Management (per month)", quantity: 12, uom: "Month" },
      { id: "rfxl-0028-2", itemCode: "FAC-HVAC-PM", description: "HVAC Preventive Maintenance", quantity: 12, uom: "Month" },
    ],
  },
  {
    id: "rfx-rfp-2026-0040",
    reference: "RFP-2026-0040",
    type: "RFP",
    title: "Supply, Delivery & Commissioning of Data Centre UPS Systems",
    description:
      "Proposal for the supply and commissioning of redundant UPS systems and associated battery banks for the secondary data centre.",
    publishedAt: "2026-06-25T09:00:00Z",
    closingAt: "2026-07-25T16:00:00Z",
    status: "Invited",
    category: "IT Hardware",
    lines: [
      { id: "rfxl-0040-1", itemCode: "DC-UPS-40K", description: "40kVA Modular UPS (N+1)", quantity: 2, uom: "Unit" },
      { id: "rfxl-0040-2", itemCode: "DC-BAT-BANK", description: "VRLA Battery Bank (10-min autonomy)", quantity: 2, uom: "Bank" },
      { id: "rfxl-0040-3", itemCode: "DC-COMM-SVC", description: "Commissioning & Load Testing", quantity: 1, uom: "Service" },
    ],
  },
];

export function getRfxEvent(id: string): RfxEvent | undefined {
  return rfxEvents.find((r) => r.id === id);
}
