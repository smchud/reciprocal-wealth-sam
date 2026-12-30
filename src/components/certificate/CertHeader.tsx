import { CERT_HEADER } from "./markup";

/** Site header from "The Certificate". Rendered on every page. */
export default function CertHeader() {
  return (
    <div
      className="rwc rwc-contents"
      dangerouslySetInnerHTML={{ __html: CERT_HEADER }}
    />
  );
}
