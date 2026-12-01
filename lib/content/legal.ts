// DRAFT. Bracketed text is a placeholder for counsel to complete. The
// unbracketed statements describe how the site actually works today (which
// forms exist, where submissions go, who hosts it) and must be kept in step
// with the code if that changes. Remove LEGAL_DRAFT_NOTICE once reviewed.

export const LEGAL_DRAFT_NOTICE =
  "Draft: bracketed text needs legal review before this page goes live.";
export const LEGAL_LAST_UPDATED = "[Date]";

export type LegalSection = { title: string; body: string[]; dataRows?: string[] };

export type LegalDocument = {
  slug: "terms" | "privacy";
  title: string;
  description: string;
  sections: LegalSection[];
};

export const TERMS: LegalDocument = {
  slug: "terms",
  title: "Terms of Service",
  description: "Terms of Service for grinbuck.com.",
  sections: [
    {
      title: "Who we are",
      body: [
        "grinbuck.com is operated by Grinbuck Technologies Inc., based in Victoria, British Columbia. By using this site you agree to these terms. [Confirm registered business address.]",
      ],
    },
    {
      title: "Using the site",
      body: ["[Acceptable use: what visitors may and may not do on the site.]"],
    },
    {
      title: "Quotes and orders",
      body: [
        "Submitting a quote, shop, or pilot-kit request sends us your details so we can follow up. A request is not an order. [Confirm when a quote becomes binding, plus payment, shipping, and returns terms.]",
      ],
    },
    {
      title: "ClickIT is not a medical device",
      body: [
        "ClickIT doesn't claim to improve focus, attention, grades, or ADHD symptoms. It isn't a treatment. [Counsel to confirm wording and any product-safety notices.]",
      ],
    },
    {
      title: "Other sites",
      body: [
        "tabMonk (tabmonk.com) and QP Quintet (qpquintet.ca) run on their own sites, under their own terms. [Confirm.]",
      ],
    },
    {
      title: "Intellectual property",
      body: ["[Ownership of site content and the grinbuck, Grinbuck3D, and ClickIT names and logos.]"],
    },
    {
      title: "Liability and governing law",
      body: [
        "[Disclaimers, limitation of liability, and governing law for counsel to draft. Likely British Columbia, Canada; confirm.]",
      ],
    },
  ],
};

export const PRIVACY: LegalDocument = {
  slug: "privacy",
  title: "Privacy Policy",
  description: "Privacy Policy for grinbuck.com.",
  sections: [
    {
      title: "What we collect",
      body: [
        "Only what you type into our forms: your name or company, email, message, and for quote requests, project, quantity, and institution details.",
      ],
      dataRows: [
        "/contact → name, email, message",
        "/grinbuck3d/quote → company or name, email, project type, part, quantity, deadline",
        "/grinbuck3d/clickit/quote → name, email, request type, quantity, variant",
        "/grinbuck3d/clickit/pilot-kit → institution, type, contact name, email, unit count, variant",
      ],
    },
    {
      title: "How we use it",
      body: [
        "To reply to you and prepare quotes. Form submissions are sent as email to our team through our email provider, Resend. [Confirm there are no other uses, such as marketing.]",
      ],
    },
    {
      title: "Service providers",
      body: [
        "The site is hosted on Vercel. Email is delivered by Resend and Google Workspace. [Confirm the full list and where data is stored.]",
      ],
    },
    {
      title: "Cookies and analytics",
      body: ["[Confirm whether the site uses cookies or analytics, and list them.]"],
    },
    {
      title: "Retention and your rights",
      body: [
        "[How long inquiries are kept and how to request access, correction, or deletion. Counsel to confirm obligations under BC and Canadian privacy law.]",
      ],
    },
  ],
};

