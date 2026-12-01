import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRIVACY } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: `${PRIVACY.title}: Grinbuck Technologies`,
  description: PRIVACY.description,
};

/** `/privacy` route: Privacy Policy (draft pending legal review). */
export default function PrivacyPage() {
  return <LegalPage document={PRIVACY} />;
}
