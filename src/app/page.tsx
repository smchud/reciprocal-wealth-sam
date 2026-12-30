import type { Metadata } from "next";
import { CERT_DEFS, CERT_MAIN } from "@/components/certificate/markup";

// Canonical so /?anything is not treated as a second copy of the homepage.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Homepage: "The Certificate" (Website Direction 02, Build 12).
 * Markup and styles are generated from the approved build; header, footer
 * and page behaviour live in the root layout.
 */
export default function Home() {
  return (
    <div className="rwc" dangerouslySetInnerHTML={{ __html: CERT_DEFS + CERT_MAIN }} />
  );
}
