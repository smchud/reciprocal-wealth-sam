import { CERT_FOOTER } from "./markup";

/** Site footer from "The Certificate", with the site's regulatory disclosure
 *  and links to every page. Rendered on every page. */
export default function CertFooter() {
  const html = CERT_FOOTER.replace("{{YEAR}}", String(new Date().getFullYear()));
  return (
    <div className="rwc rwc-contents" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
