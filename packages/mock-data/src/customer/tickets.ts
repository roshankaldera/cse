import type { SupportTicket } from "@pbss/types";

export const supportTickets: SupportTicket[] = [
  {
    id: "tc-cse-9941",
    subject: "Technical issue with automated disclosure upload API",
    type: "Post-Project",
    priority: "High",
    status: "Assigned",
    relatedProject: "Listed Company Portal Migration Project",
    createdAt: "2026-06-24T08:30:00Z",
    updatedAt: "2026-06-27T14:10:00Z",
    assignee: "CSE IT Compliance Team — Tharindu Rajapaksa",
    messages: [
      {
        id: "msg-9941-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body:
          "Following the completion of our portal integration project (Phase 1), we are encountering an error when uploading our Interim Financial Statements via the automated API node. Please assist as we have a market announcement deadline this week.",
        timestamp: "2026-06-24T08:30:00Z",
      },
      {
        id: "msg-9941-2",
        author: "Tharindu Rajapaksa",
        authorRole: "agent",
        body:
          "Thank you for the report. We have reproduced the 415 error on the disclosure endpoint and routed it to the integration team. Could you confirm the content-type header your client is sending?",
        timestamp: "2026-06-25T10:05:00Z",
      },
      {
        id: "msg-9941-3",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body: "We are sending application/xml. I have attached the error log from our gateway for reference.",
        timestamp: "2026-06-25T11:40:00Z",
      },
      {
        id: "msg-9941-4",
        author: "Tharindu Rajapaksa",
        authorRole: "agent",
        body:
          "Understood. A hotfix is scheduled for tonight's maintenance window. We will confirm once deployed and ask you to retry.",
        timestamp: "2026-06-27T14:10:00Z",
      },
    ],
    attachments: [
      {
        id: "att-9941-1",
        name: "error_log_disclosure_api.txt",
        size: 18420,
        mimeType: "text/plain",
        uploadedAt: "2026-06-25T11:40:00Z",
      },
    ],
  },
  {
    id: "tc-cse-9928",
    subject: "Discrepancy in VAT applied on Q1 data feed invoice",
    type: "Billing/Invoicing",
    priority: "Medium",
    status: "Open",
    createdAt: "2026-06-28T09:15:00Z",
    updatedAt: "2026-06-28T09:15:00Z",
    messages: [
      {
        id: "msg-9928-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body:
          "Invoice INV-2026-0331 appears to apply VAT on the redundant failover line that we believe is zero-rated. Could you review and clarify?",
        timestamp: "2026-06-28T09:15:00Z",
      },
    ],
    attachments: [],
  },
  {
    id: "tc-cse-9912",
    subject: "Request to re-issue corrected tax invoice",
    type: "Billing/Invoicing",
    priority: "Low",
    status: "Pending Customer Action",
    createdAt: "2026-06-15T10:00:00Z",
    updatedAt: "2026-06-22T16:30:00Z",
    assignee: "CSE Finance — Ishara Wijesinghe",
    messages: [
      {
        id: "msg-9912-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body: "The billing address on INV-2026-0289 is outdated. Please re-issue with our registered office address.",
        timestamp: "2026-06-15T10:00:00Z",
      },
      {
        id: "msg-9912-2",
        author: "Ishara Wijesinghe",
        authorRole: "agent",
        body:
          "We can re-issue once you confirm the updated registered address in writing. Please reply with the confirmation so we can proceed.",
        timestamp: "2026-06-22T16:30:00Z",
      },
    ],
    attachments: [],
  },
  {
    id: "tc-cse-9897",
    subject: "Guidance on quarterly disclosure submission timelines",
    type: "Corporate Disclosures",
    priority: "Medium",
    status: "Resolved",
    createdAt: "2026-05-30T11:20:00Z",
    updatedAt: "2026-06-04T09:45:00Z",
    assignee: "CSE Regulatory Affairs — Dinesha Karunaratne",
    messages: [
      {
        id: "msg-9897-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body: "Could you confirm the cut-off time on the final day for interim financial statement submissions?",
        timestamp: "2026-05-30T11:20:00Z",
      },
      {
        id: "msg-9897-2",
        author: "Dinesha Karunaratne",
        authorRole: "agent",
        body:
          "Submissions must be lodged by 16:30 IST on the deadline date. The portal accepts filings until then, after which a late flag is applied. I'm marking this as resolved — please reopen if you need anything further.",
        timestamp: "2026-06-04T09:45:00Z",
      },
    ],
    attachments: [],
  },
  {
    id: "tc-cse-9885",
    subject: "Clarification on annual listing fee assessment",
    type: "Fee Disputes",
    priority: "High",
    status: "Assigned",
    createdAt: "2026-06-19T13:40:00Z",
    updatedAt: "2026-06-26T11:05:00Z",
    assignee: "CSE Finance — Ishara Wijesinghe",
    messages: [
      {
        id: "msg-9885-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body:
          "Our FY2026 listing fee assessment appears to be based on a market capitalisation band that differs from our latest filing. We would like this reviewed.",
        timestamp: "2026-06-19T13:40:00Z",
      },
      {
        id: "msg-9885-2",
        author: "Ishara Wijesinghe",
        authorRole: "agent",
        body:
          "Thank you. We have escalated this to the fee assessment committee and will revert with the recalculated band within five business days.",
        timestamp: "2026-06-26T11:05:00Z",
      },
    ],
    attachments: [
      {
        id: "att-9885-1",
        name: "fee_assessment_query.pdf",
        size: 142880,
        mimeType: "application/pdf",
        uploadedAt: "2026-06-19T13:40:00Z",
      },
    ],
  },
  {
    id: "tc-cse-9870",
    subject: "Compliance certificate not reflecting recent board changes",
    type: "Listing Compliance",
    priority: "Medium",
    status: "Resolved",
    createdAt: "2026-05-12T09:00:00Z",
    updatedAt: "2026-05-18T15:20:00Z",
    assignee: "CSE Regulatory Affairs — Dinesha Karunaratne",
    messages: [
      {
        id: "msg-9870-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body: "Our compliance certificate still lists a director who resigned in April. Can this be updated?",
        timestamp: "2026-05-12T09:00:00Z",
      },
      {
        id: "msg-9870-2",
        author: "Dinesha Karunaratne",
        authorRole: "agent",
        body: "Updated and re-issued. The revised certificate is now available in your document vault.",
        timestamp: "2026-05-18T15:20:00Z",
      },
    ],
    attachments: [],
  },
  {
    id: "tc-cse-9952",
    subject: "Single sign-on session timing out during filing",
    type: "Technical Support",
    priority: "Critical",
    status: "Open",
    createdAt: "2026-06-29T17:05:00Z",
    updatedAt: "2026-06-29T17:05:00Z",
    messages: [
      {
        id: "msg-9952-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body:
          "Our finance team is being logged out mid-filing, losing draft disclosures. This is blocking a time-sensitive announcement. Please treat as urgent.",
        timestamp: "2026-06-29T17:05:00Z",
      },
    ],
    attachments: [
      {
        id: "att-9952-1",
        name: "session_timeout_screenshot.png",
        size: 388210,
        mimeType: "image/png",
        uploadedAt: "2026-06-29T17:05:00Z",
      },
    ],
  },
  {
    id: "tc-cse-9844",
    subject: "Post-go-live training request for disclosure team",
    type: "Post-Project",
    priority: "Low",
    status: "Resolved",
    relatedProject: "Listed Company Portal Migration Project",
    createdAt: "2026-04-25T10:30:00Z",
    updatedAt: "2026-05-02T12:00:00Z",
    assignee: "CSE IT Compliance Team — Tharindu Rajapaksa",
    messages: [
      {
        id: "msg-9844-1",
        author: "Sanjaya Bandara",
        authorRole: "customer",
        body:
          "Now that Phase 1 is live, we would like a refresher training session for two new members of our disclosure team.",
        timestamp: "2026-04-25T10:30:00Z",
      },
      {
        id: "msg-9844-2",
        author: "Tharindu Rajapaksa",
        authorRole: "agent",
        body: "Scheduled a virtual session and shared the materials. Marking as resolved — reach out if more support is needed.",
        timestamp: "2026-05-02T12:00:00Z",
      },
    ],
    attachments: [],
  },
];

export function getSupportTicket(id: string): SupportTicket | undefined {
  return supportTickets.find((t) => t.id === id);
}
