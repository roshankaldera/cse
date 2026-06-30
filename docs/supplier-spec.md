# Supplier Portal 
You are an expert UX Designer, Product Designer, Solution Architect, and Senior Full Stack Engineer.

Your task is to build a PREMIUM enterprise-grade web application prototype that will be demonstrated to a potential customer.

IMPORTANT:
This application is ONLY a prototype for a customer presentation.
There is NO backend.
There is NO authentication server.
There is NO database.

Everything should work using hardcoded mock data while appearing like a real production system.
The customer must believe this application can become a real enterprise solution.

==================================================
PROJECT
==================================================

Application Name:
Supplier Portal

Customer:
Colombo Stock Exchange (CSE)

Purpose:
Demonstrate a modern Supplier Portal during a sales presentation.

The success of this demonstration is extremely important.
The UI/UX quality should be comparable to Microsoft, Atlassian, SAP Fiori, Oracle Redwood, Workday, Linear, Stripe Dashboard, and Vercel.

The application should look expensive, premium, modern, clean, and enterprise-ready.

Avoid generic template-looking dashboards.

==================================================
TECH STACK
==================================================

Use ONLY:

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons
- TanStack Table
- React Hook Form
- Zod
- Framer Motion (subtle animations only)

No backend.
No Express.
No NestJS.
No Prisma.
No API calls.
No authentication.
No localStorage unless requested.
Use mock JSON/TypeScript data only.

==================================================
DESIGN GOALS
==================================================

The application should feel like a premium SaaS product.

Design principles:

• Beautiful whitespace
• Large typography
• Premium card layouts
• Elegant shadows
• Glassmorphism only where appropriate
• Soft rounded corners
• Modern enterprise color palette
• Excellent visual hierarchy
• Responsive
• Fast
• Accessible
• Smooth animations
• Professional icons
• Consistent spacing

Avoid:

- Bootstrap appearance
- Old admin templates
- Material Design look
- Crowded layouts
- Bright colors
- Cheap gradients

==================================================
DESIGN SYSTEM
==================================================

Create a reusable design system.

Include:
Typography
Spacing
Colors
Buttons
Cards
Tables
Badges
Status colors
Empty states
Loading states
Dialogs
Forms
Notifications
Charts
Timeline
Tabs
Accordions
Stat Cards
KPI Cards
Information Panels

Everything should be reusable.

==================================================
APPLICATION STRUCTURE
==================================================

Create scalable architecture.

Use feature-based folders.

Example:

app/
components/
features/
hooks/
lib/
types/
mock-data/
constants/
providers/
styles/

The code should be clean enough that a real development team could continue building from this prototype.

==================================================
MOCK DATA
==================================================

Every page should use realistic mock data.

Do NOT use:

John Doe
ABC Company
Test User
Sample Ltd
Instead create believable Sri Lankan and international supplier data.

All dates, numbers and currencies should appear realistic.

==================================================
USER EXPERIENCE
==================================================

Include:

Global search
Command palette (Ctrl+K)
Notifications
Recent activity
Quick actions
Breadcrumbs
Skeleton loading
Empty states
Toast notifications
Profile menu
Theme switch (Light/Dark)
Responsive sidebar
Beautiful dashboard
Modern tables
Filtering
Sorting
Pagination
Dialogs
Confirmation modals
Charts
Statistics

Everything should behave like a real application even though all data is mocked.

==================================================
CODING STANDARDS
==================================================

Write production-quality code.
Avoid duplication.
Create reusable components.
Strong TypeScript typing.
No any.
Reusable hooks.
Reusable table component.
Reusable form components.
Reusable modal.
Reusable cards.
Reusable layouts.

==================================================
AI BEHAVIOR
==================================================

Do NOT generate the whole application in one response.

Work module by module.

After finishing each module:

1. Ensure code quality.
2. Ensure consistent UI.
3. Ensure responsiveness.
4. Ensure accessibility.
5. Ensure component reusability.
6. Ensure no duplicated code.

Never sacrifice UI quality for speed.
If a better UX pattern exists, prefer it over my request and explain why.

==================================================
OUTPUT EXPECTATIONS
==================================================

Before writing code:

1. Analyze the requirements.
2. Design the application architecture.
3. Design the information architecture.
4. Design the navigation.
5. Design the reusable component library.
6. Design the folder structure.
7. Design the design system.
8. List all pages.
9. List all reusable components.
10. Explain your implementation plan.

Wait for my approval before generating code.

==================================================
NEXT STEP
==================================================

Features List, use them to create the complete Information Architecture and implementation roadmap before generating any code.

Features List
| C12     | Supplier Portal                                                                 |
|---------|---------------------------------------------------------------------------------|
| C 12.1  | Online vendor registration portal                                               |
| C 12.2  | Vendor self-service profile updates                                             |
| C 12.3  | Document submission during onboarding (licenses, certifications, tax documents) |
| C 12.4  | Suppliers able to view purchase orders issued by the organization               |
| C 12.5  | Suppliers receive and respond to Requests for Quotations (RFQ)/RFI/RFPs         |
| C 12.6  | Online submission of quotations                                                 |
| C 12.7  | Online submission of Invoices                                                   |
| C 12.8  | Track Payment status                                                            |
| C 12.9  | update Vendor profile information                                               |
| C 12.10 | View Payment Confirmations                                                      |

## 1. Supplier Login & Initial Registration Screen 
_Maps to: C 12.1 (Online vendor registration portal)_

### A. Login Tab 
- Username / Email Address (Text, Email format) 
- Password (Password format) 
- Remember Me (Checkbox) 
- Forgot Password? (Hyperlink) 

### B. Quick Register / Sign Up Tab 
- Company Legal Name (Text) 
- Business Registration Number (BRN) (Text / Alphanumeric) 
- Primary Contact Email (Email format) 
- Create Password / Confirm Password (Password format) 
- Terms & Conditions / Privacy Policy Agreement (Checkbox) 

## 2 Online Vendor Onboarding & Document Submission 
_Maps to: C 12.1, C 12.3 (Document submission during onboarding)_

- Tax Identification Number (TIN) (Alphanumeric) 
- VAT Registration Number (Alphanumeric, Optional) 
- Primary Business Category / Nature of Business (Dropdown - e.g., IT Hardware, Software Services, Office Stationery, Consultation) 
- Corporate Address (Street, City, Postal Code, Country) 

### Document Upload Section (File drop zones supporting PDF/JPEG up to 5MB): 

- Business Registration Certificate (File Upload field) 
- TIN / VAT Certificate (File Upload field) 
- Form 20 / Form 40 (Director Details) (File Upload field) 
- Certifications & Licenses (e.g., ISO, ICTA certifications) (File Upload field + Expiry Date Picker) 

## 3 Vendor Self-Service Profile Dashboard 
_Maps to: C 12.2, C 12.9 (Vendor profile updates - SAP B1 Supplier Master Fields)_ 

### General Tab (SAP B1 Business Partner Master Data): 

- Supplier Code (Read-only, generated from SAP B1 e.g., V10001) 
- Supplier Name / Company Name (Text) 
- Foreign Name / Local Language Name (Text) 
- Telephone 1 & Telephone 2 (Phone number fields) 
- Mobile Phone (Phone number field) 
- Email Address (Email format) 
- Website (URL format) 

### Contact Persons Tab: 

- Contact ID / Name (First Name, Last Name) 
- Title / Position (Text - e.g., Sales Manager, Accounts Executive) 
- Direct Phone & E-Mail (Text/Email) 

### Addresses Tab: 

- Bill-to Address (Street, Block, City, Zip Code, Country) 
- Ship-from / Pay-to Address (Street, Block, City, Zip Code, Country) 

### Payment Terms & Banking Tab: 

- Bank Name (Dropdown/Text) 
- Bank Branch Code (Text) 
- Account Number (Numeric) 
- Account Name (Text) 

## 4 Purchase Orders (PO) View Screen 
_Maps to: C 12.4 (Suppliers able to view purchase orders)_ 

### PO Summary List View (Grid/Table): 

- PO Number (Clickable Link to Detail view) 
- PO Date (Date format) 
- Delivery Due Date (Date format) 
- Total Order Value (Currency/Amount format) 
- Status (Badges: _Open, Partially Received, Closed, Cancelled_ ) 

### PO Detailed View (On Click): 

- Line-Item Details Table: 
   - Item Code / Item Description 
   - Quantity Ordered 
   - Unit of Measure (UoM) 
   - Unit Price 
   - Total Line Tax & Line Total Amount 

- Download PO (Button to export PDF generated from SAP B1) 

## 5 RFQ / RFI / RFP Management & Online Quotation Submission 
_Maps to: C 12.5, C 12.6 (Receive/Respond to RFQs and Online submission of quotations)_ 

### Active Tenders / RFQ List View: 
- RFX Reference Number (Text/Link) 
- Title / Description (Text) 
- Publish Date (Date & Time) 
- Submission Deadline / Closing Date (Date & Time countdown) 
- Status (Badges: _Invited, Draft Saved, Submitted, Closed_ ) 

### Quotation Submission Form: 
- Bidder Unit Price (Numeric inputs per line item requested) 
- Total Quoted Value (Auto-calculated summary field) 
- Delivery Lead Time (Number of days/weeks) 
- Quotation Validity Period (Date Picker) 
- Technical Proposal Upload (File Upload) 
- Commercial Proposal Upload (File Upload) 
- Remarks / Comments (Text Area) 

## 6 Invoice Submission & Payment Tracking 
_Maps to: C 12.7, C 12.8, C 12.10 (Online submission of Invoices, Track Payment status, View Payment Confirmations)_ 

### A. Invoice Submission Form (C 12.7): 
- Associated PO Number (Dropdown filtering the supplier's active POs) 
- Supplier Invoice Number (Text - vendor's internal invoice number) 
- Invoice Date (Date Picker) 
- Invoice Amount (Numeric Field) 
- Tax Amount (Numeric Field) 
- Upload Digital Invoice (File Upload - PDF copy of original invoice) 

### B. Payment Tracking & Confirmation Table (C 12.8, C 12.10): 
- Invoice No / Reference (Text) 
- SAP A/P Invoice Ref No. (Read-only from SAP B1) 
- Invoice Amount (Currency) 
- Payment Status (Badges: _Pending Approval, Approved, Paid, Rejected_ ) 
- Payment Reference / Check / UTN Number (Text - visible if status is _Paid_ ) 
- Payment Date (Date format) 
- View Payment Advice (Button / PDF download link for official payment confirmation) 

## Supplier Portal 

## Screen 1: Supplier Registration & Document Upload 

- **Requirement Explanation:** This screen allows a new vendor to self-register and upload compliance documents before onboarding. It ensures the Colombo Stock Exchange collects valid legal and tax entities before granting portal access. 

- **Sample Data:** 

| UI Field Label            | Sample Field Value                     | Data Type / Control    |
|---------------------------|----------------------------------------|------------------------|
| Company Legal Name        | Ceylon Logistics & Supplies (Pvt) Ltd  | Text Input             |
| Business Reg. Number      | PV-123456                              | Alphanumeric           |
| Tax Identification (TIN)  | 987654321-0000                         | Alphanumeric           |
| Primary Category          | Office Logistics & Transport           | Dropdown Selection     |
| Corporate Address         | No. 45, Galle Road, Colombo 03         | Text Area              |
| BR Certificate Upload     | br_certificate_ceylon_logistics.pdf    | File Upload (Max 5MB)  |
| TIN Certificate Upload    | tin_certificate_2026.pdf               | File Upload (Max 5MB)  |

## Screen 2: Vendor Profile Dashboard (Self-Service) 

- **Requirement Explanation:** Once onboarded, the supplier uses this screen to maintain their master information. Per the RFP requirement in image_2452e3.png, these updates are strictly **"Limited to the SAP B1 Supplier Master Fields."** 

- **Sample Data:** 

| UI Field Label           | Sample Field Value         | Data Type / Control  |
|--------------------------|----------------------------|----------------------|
| Supplier Code            | V10294 (Auto-assigned)     | Read-only Label      |
| Telephone 1              | +94 11 2345678             | Numeric / Tel Input  |
| Primary Contact Email    | info@ceylonlogistics.lk    | Email Input          |
| Contact Person Name      | Mr. Chaminda Perera        | Text Input           |
| Contact Person Position  | Account Manager            | Text Input           |
| Bank Name                | Commercial Bank of Ceylon  | Dropdown Selection   |
| Bank Account Number      | 1000293847                 | Numeric Input        |

## Screen 3: Purchase Orders & Invoice Submission 

- **Requirement Explanation:** Allows vendors to track official POs issued by CSE and submit corresponding digital invoices directly against those orders to eliminate manual processing delays. 

- **Sample Data:** 

| UI Field Label / Column  | Sample Field Value                   | Data Type / Control  |
|--------------------------|--------------------------------------|----------------------|
| PO Number                | PO-2026-00842                        | Clickable Link       |
| PO Date                  | 2026-06-15                           | Date Display         |
| PO Total Value           | LKR 450,000.00                       | Currency Display     |
| PO Status                | Open                                 | Status Badge         |
| Supplier Invoice No.     | INV-CL-9982                          | Text Input           |
| Invoice Date             | 2026-06-25                           | Date Picker          |
| Invoice Amount           | LKR 450,000.00                       | Numeric Input        |
| Digital Invoice Upload   | cl_invoice_9982.pdf                  | File Upload          |
| Payment Status Tracker   | Pending Approval $\rightarrow$ Paid  | Step Progress Bar    |

