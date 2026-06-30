# Customer Portal 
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
Customer Portal

Customer:
Colombo Stock Exchange (CSE)

Purpose:
Demonstrate a modern Customer Portal during a sales presentation.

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
Instead create believable Sri Lankan and customer data.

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
| H      | Customer Self-Service Portal                                                                     |
|--------|--------------------------------------------------------------------------------------------------|
| H 1    | Customer Registration & Access. Does the proposed solution facilitate                            |
| H 1.1  | Secure login with username/password and multi-factor authentication                              |
| H 2    | Customer Self-Service Portal Features Does. the proposed solution facilitate                     |
| H 2.1  | View sales quotations issued to the customer                                                     |
| H 2.2  | Ability to Approve or reject quotations online                                                   |
| H 2.3  | View sales orders and order status                                                               |
| H 2.4  | View historical orders and transactions                                                          |
| H 2.5  | View and download invoices and proforma invoices                                                 |
| H 2.6  | Ability to raise service requests or support tickets                                             |
| H 2.7  | Track status of service requests                                                                 |
| H 2.8  | Payment confirmation notifications                                                               |
| H 2.9  | Clients should be able to forward post-project inquiries                                         |
| H 2.10 | Client Acknowledge requests for Advance payments and share the payment proofs through the portal |

## 1. Secure Login & Multi-Factor Authentication (MFA) 
_Maps to: H 1.1 (Secure login with username/password and multi-factor authentication)_ 

### A. Primary Login Screen 
- **Username / Registered Email** (Text, Email format) 
- **Password** (Password format) 
- **Login Button** (Action) 

### B. Multi-Factor Authentication (MFA) Screen 
- **MFA Verification Code** (6-digit numeric field) 
- **Resend Code Via SMS** (Button/Trigger) — _Note: The RFP specifically highlights an SMS Gateway should be provided._ 

## 2. Sales Quotation Management 
_Maps to: H 2.1, H 2.2 (View sales quotations, Approve/reject online)_ 

### A. Quotation Summary List View: 
- **Quotation Number** (Clickable Link to detail view) 
- **Quotation Date** (Date format) 
- **Validity Date** (Date format) 
- **Total Amount** (Currency) 
- **Status** (Badges: _Pending Review, Approved, Rejected, Expired_ ) 

### B. Quotation Detail View & Action Form: 
- **Line Item Table** (Item Description, Quantity, Unit Price, Tax, Line Total) 
- **Customer Feedback / Reason for Rejection** (Text Area field, visible if "Reject" is selected) 
- **Approve Quotation** (Button - triggers digital signature/confirmation) 
- **Reject Quotation** (Button) 

## 3. Order Tracking & Historical Transactions 
_Maps to: H 2.3, H 2.4 (View sales orders, order status, historical orders and transactions)_ 

### A. Active Sales Orders View: 
- **Sales Order (SO) Number** (Alphanumeric/Link) 
- **Order Date** (Date format) 
- **Estimated Delivery / Fulfillment Date** (Date format) 
- **Order Status** (Dynamic Status Tracker / Badges: _Ordered, In Progress, Dispatched, Delivered_ ) 

### B. Transaction History / Archive Tab: 
- **Transaction Type Filter** (Dropdown: _All, Sales Orders, Invoices, Payments_ ) 
- **Date Range Picker** (From Date - To Date) 
- **Document Ref No.** (Text/Link) 
- **Net Amount Paid / Invoiced** (Currency) 

## 4. Invoices & Proforma Invoices 
_Maps to: H 2.5 (View and download invoices and proforma invoices)_ Data Fields: 

- **Document Type** (Label/Badge: _Proforma Invoice_ or _Tax Invoice_ ) 
- **Invoice Number** (Text) 
- **Posting Date** (Date format) 
- **Due Date** (Date format) 
- **Total Before Tax** (Currency) 
- **Tax / VAT Amount** (Currency) 
- **Total Balance Due** (Currency) 
- **Download PDF** (Button) — _Note: Layouts should be customizable as given by the client._ 

## 5. Support Tickets & Post-Project Inquiries 
_Maps to: H 2.6, H 2.7, H 2.9 (Raise service requests, Track status, Forward post-project inquiries)_ 

### A. Raise New Ticket / Inquiry Form: 
- **Inquiry Type** (Dropdown: _Technical Support, Billing/Invoicing, Post-Project_ ) — _Note: The RFP explicitly requests a separate inquiry type labeled "Post-Project"._ 
- **Subject / Title** (Text) 
- **Related Project / Contract** (Dropdown mapping to customer history) 
- **Description** (Rich Text Area) 
- **Attachment** (File Upload) 

### B. Service Request Tracking List: 
- **Ticket ID** (Text / Clickable link) 
- **Created Date** (Date format) 
- **Inquiry Type** (Text badge) 
- **Last Updated** (Date/Time format) 
- **Status** (Badges: _Open, Assigned, Pending Customer Action, Resolved_ ) 

## 6. Advance Payments & Proof Submission 
_Maps to: H 2.8, H 2.10 (Payment confirmation notifications, Acknowledge advance payments, share proofs)_ 

### A. Advance Payment Request Screen: 
- **Advance Request ID** (Text Ref) 
- **Requested Amount** (Currency) 
- **Acknowledge Request** (Checkbox / Confirmation Button) 

### B. Share Payment Proof Form: 
- **Payment Method** (Dropdown: _Bank Transfer, Credit Card, Cheque_ ) 
- **Transaction / Reference Number** (Text) 
- **Payment Date** (Date Picker) 
- **Upload Payment Proof** (File Upload) — _Note: The RFP specifies "Attachments only" for this workflow section._ 

### C. Payment Confirmation Banner/Notification (H 2.8): 
- **Confirmation Message Banner** (Text field indicating successful processing) 

- _Back-end note for developer:_ Trigger an integrated SMS notification upon confirmation. 

## Customer Portal 

## Screen 1: Quotation Approval & Order Tracking 

- **Requirement Explanation:** Customers can view historical and active sales quotes sent by CSE. Per the RFP requirement in image_24d642.png, the user must be able to digitally **approve or reject quotations online** . 

- **Sample Data:** 
| UI Field Label / Column  | Sample Field Value                       | Data Type / Control  |
|--------------------------|------------------------------------------|----------------------|
| Quotation Reference      | SQ-2026-0115                             | Clickable Link       |
| Valid Until              | 2026-07-10                               | Date Display         |
| Quoted Service           | Annual Corporate Data Feed Subscription  | Text Display         |
| Total Net Amount         | LKR 1,200,000.00                         | Currency Display     |
| Action Buttons           | [Approve] / [Reject]                     | Button Group         |


## Screen 2: Listed Company Support & Post-Project Inquiries 

- **Requirement Explanation:** This screen allows listed companies registered with the CSE to log regulatory support tickets, request technical assistance for corporate announcement portals, or submit post-project inquiries related to new listings, transitions, or system updates. Per the RFP requirement in image_24d642.png, a dedicated type must be available for **"Post-Project"** inquiries. 

- **Sample Data:** 

| UI Field Label           | Sample Field Value                                                                                                                                                                             | Data Type / Control        |
|--------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------|
| Ticket ID                | TC-CSE-9941 (Auto-generated)                                                                                                                                                                   | Read-only Label            |
| Listed Company Name      | Access Engineering PLC (or John Keells Holdings PLC)                                                                                                                                           | Read-only / Auto-filled    |
| Trading Symbol / Ticker  | AEL.N0000                                                                                                                                                                                      | Read-only Label            |
| Inquiry Type             | Post-Project (Options: Corporate Disclosures, Listing Compliance, Fee Disputes, Post-Project)                                                                                                  | Dropdown Selection         |
| Subject / Summary        | Technical issue with automated disclosure upload API                                                                                                                                           | Text Input                 |
| Detailed Description     | Following the completion of our portal integration project (Phase 1), we are encountering an error when uploading our Interim Financial Statements via the automated API node. Please assist.  | Rich Text Area             |
| Related Project / Phase  | Listed Company Portal Migration Project                                                                                                                                                        | Dropdown / Reference Link  |
| Priority Level           | High (Due to market announcement deadlines)                                                                                                                                                    | Dropdown Selection         |
| Attachment               | error_log_disclosure_api.txt                                                                                                                                                                   | File Upload                |
| Status Tracker           | Assigned to CSE IT Compliance Team                                                                                                                                                             | Status Badge               |


## Screen 3: Advance Payments & Proof Submission 

- **Requirement Explanation:** When a project or service requires an upfront payment deposit, the client can acknowledge the advance request and upload payment receipts. The image image_24d642.png indicates this specific data submission field is for **"Attachments only"** . 

- **Sample Data:** 

| UI Field Label           | Sample Field Value                              | Data Type / Control  |
|--------------------------|-------------------------------------------------|----------------------|
| Advance Request ID       | APR-2026-004                                    | Read-only Ref        |
| Requested Deposit        | LKR 350,000.00                                  | Currency Display     |
| Customer Acknowledgment  | [x] "I acknowledge the advance payment terms."  | Checkbox             |
| Payment Method Used      | Bank Transfer (SLIPS/CEFT)                      | Dropdown Selection   |
| Transaction/UTR Ref      | CEFT99824011293                                 | Alphanumeric Input   |
| Upload Payment Proof     | bank_receipt_adv_350k.pdf                       | File Upload Only     |


