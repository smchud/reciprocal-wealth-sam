import Link from "next/link";
import Logo from "@/components/shared/Logo";
import PencilRule from "@/components/shared/PencilRule";
import StippleEdge from "@/components/shared/StippleEdge";
import { siteConfig, footerLinks } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="relative bg-deep-forest text-white">
      <StippleEdge side="above" />
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Logo variant="horizontal" theme="dark" showTagline />
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60 mb-4">
              Navigation
            </h4>
            <nav className="flex flex-col">
              {footerLinks.map((link) => {
                const isExternal = link.href.startsWith("http");
                const className = "flex items-center min-h-11 text-sm text-white/65 hover:text-white transition-colors";
                if (isExternal) {
                  return (
                    <a
                      key={`${link.label}-${link.href}`}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={`${link.label}-${link.href}`}
                    href={link.href || "/"}
                    className={className}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60 mb-4">
              Contact
            </h4>
            <div className="text-sm text-white/65">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center min-h-11 hover:text-white transition-colors"
              >
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center min-h-11 hover:text-white transition-colors"
              >
                {siteConfig.phone}
              </a>
              <p className="py-2.5">{siteConfig.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <PencilRule className="mb-6 text-white/25" />
          <p className="text-xs font-medium text-white/60">
            Reciprocal Wealth, LLC · Registered Investment Adviser
          </p>
          {/* Regulatory disclosure text and the links to the Disclosures and
              Privacy Policy pages. Opacity here is a legibility floor, not a
              styling choice: below roughly white/50 these drop under the 4.5:1
              contrast ratio on deep forest, which is hard to defend for
              required disclosures. Don't lighten these without re-checking. */}
          <p className="mt-2 text-xs text-white/55 leading-relaxed">
            {siteConfig.disclosure} Registration as an investment adviser
            does not imply any certain level of skill or training. See our{" "}
            <Link href="/disclosures" className="underline hover:text-white transition-colors">
              Disclosures
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline hover:text-white transition-colors">
              Privacy Policy
            </Link>{" "}
            for more information.
          </p>
          <p className="mt-3 text-xs text-white/55">{siteConfig.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
