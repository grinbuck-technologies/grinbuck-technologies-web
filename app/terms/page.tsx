import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { TERMS } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: `${TERMS.title}: Grinbuck Technologies`,
  description: TERMS.description,
};

/** `/terms` route: Terms of Service (draft pending legal review). */
export default function TermsPage() {
  return <LegalPage document={TERMS} />;
}
