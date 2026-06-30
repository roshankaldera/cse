import type {
  Supplier,
  SupplierContact,
  SupplierAddress,
  SupplierBanking,
  OnboardingDocument,
} from "@pbss/types";

/** The signed-in supplier for the prototype session. */
export const currentSupplier: Supplier = {
  code: "V10294",
  legalName: "Ceylon Logistics & Supplies (Pvt) Ltd",
  foreignName: "සිලෝන් ලොජිස්ටික්ස් ඇන්ඩ් සප්ලයිස්",
  brn: "PV-123456",
  tin: "987654321-0000",
  vatNumber: "134567890-7000",
  category: "Office Logistics & Transport",
  telephone1: "+94 11 2345678",
  telephone2: "+94 11 2345679",
  mobile: "+94 77 4561230",
  email: "info@ceylonlogistics.lk",
  website: "https://www.ceylonlogistics.lk",
  status: "Active",
  onboardedAt: "2024-03-12T09:15:00Z",
};

export const supplierContacts: SupplierContact[] = [
  {
    id: "ct-cl-001",
    firstName: "Chaminda",
    lastName: "Perera",
    position: "Account Manager",
    phone: "+94 77 4561230",
    email: "chaminda.perera@ceylonlogistics.lk",
    isPrimary: true,
  },
  {
    id: "ct-cl-002",
    firstName: "Nadeesha",
    lastName: "Fernando",
    position: "Accounts Executive",
    phone: "+94 76 8820145",
    email: "nadeesha.fernando@ceylonlogistics.lk",
    isPrimary: false,
  },
  {
    id: "ct-cl-003",
    firstName: "Dilshan",
    lastName: "Jayawardena",
    position: "Logistics Coordinator",
    phone: "+94 71 9034522",
    email: "dilshan.jayawardena@ceylonlogistics.lk",
    isPrimary: false,
  },
];

export const supplierAddresses: SupplierAddress[] = [
  {
    id: "addr-cl-billto",
    type: "Bill-to",
    street: "No. 45, Galle Road",
    block: "Colombo 03",
    city: "Colombo",
    zipCode: "00300",
    country: "Sri Lanka",
  },
  {
    id: "addr-cl-shipfrom",
    type: "Ship-from",
    street: "No. 112, Negombo Road",
    block: "Wattala",
    city: "Wattala",
    zipCode: "11300",
    country: "Sri Lanka",
  },
  {
    id: "addr-cl-payto",
    type: "Pay-to",
    street: "No. 45, Galle Road",
    block: "Colombo 03",
    city: "Colombo",
    zipCode: "00300",
    country: "Sri Lanka",
  },
];

export const supplierBanking: SupplierBanking[] = [
  {
    id: "bank-cl-001",
    bankName: "Commercial Bank of Ceylon PLC",
    branchCode: "7056",
    accountNumber: "1000293847",
    accountName: "Ceylon Logistics & Supplies (Pvt) Ltd",
    isPrimary: true,
  },
  {
    id: "bank-cl-002",
    bankName: "Hatton National Bank PLC",
    branchCode: "0083",
    accountNumber: "0830200145566",
    accountName: "Ceylon Logistics & Supplies (Pvt) Ltd",
    isPrimary: false,
  },
];

export const onboardingDocuments: OnboardingDocument[] = [
  {
    id: "doc-cl-brc",
    type: "Business Registration Certificate",
    file: {
      id: "file-cl-brc",
      name: "br_certificate_ceylon_logistics.pdf",
      size: 482133,
      mimeType: "application/pdf",
      uploadedAt: "2024-03-10T08:42:00Z",
    },
    required: true,
  },
  {
    id: "doc-cl-tin",
    type: "TIN / VAT Certificate",
    file: {
      id: "file-cl-tin",
      name: "tin_certificate_2026.pdf",
      size: 311920,
      mimeType: "application/pdf",
      uploadedAt: "2024-03-10T08:45:00Z",
    },
    required: true,
  },
  {
    id: "doc-cl-form20",
    type: "Form 20 / Form 40",
    file: {
      id: "file-cl-form20",
      name: "form20_director_details.pdf",
      size: 256044,
      mimeType: "application/pdf",
      uploadedAt: "2024-03-10T08:51:00Z",
    },
    required: true,
  },
  {
    id: "doc-cl-iso",
    type: "Certification / License",
    file: {
      id: "file-cl-iso",
      name: "iso_9001_certification.pdf",
      size: 198330,
      mimeType: "application/pdf",
      uploadedAt: "2025-01-22T10:05:00Z",
    },
    expiryDate: "2027-01-21",
    required: false,
  },
];
