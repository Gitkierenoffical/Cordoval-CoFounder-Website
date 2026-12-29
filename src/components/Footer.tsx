import { footer, sites } from "../content";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md font-semibold text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Footer() {
  const siteLinks = [
    { href: sites.brand, label: footer.brandLabel },
    { href: sites.cofounder, label: footer.cofounderLabel },
    { href: sites.code, label: footer.codeLabel },
    { href: sites.labs, label: footer.labsLabel },
    { href: sites.media, label: footer.mediaLabel },
    { href: sites.book, label: footer.bookLabel },
  ];
  const legalLinks = [
    { href: sites.privacy, label: footer.privacyLabel },
    { href: sites.terms, label: footer.termsLabel },
  ];

  return (
    <footer className="bg-[#0B1B4A] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_0.7fr] md:items-start">
        <div className="max-w-md">
          <p className="text-base leading-relaxed text-white/90">{footer.line}</p>
          <p className="mt-4 text-base">
            {footer.contactLabel}:{" "}
            <a className={linkClass} href={`mailto:${footer.email}`}>
              {footer.email}
            </a>
          </p>
          <p className="mt-6 text-sm text-white/75">{footer.copyright}</p>
        </div>
        <nav aria-label={footer.sitesLabel}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9EBEFF]">{footer.sitesLabel}</p>
          <ul className="mt-3 flex flex-col">
            {siteLinks.map((link) => (
              <li key={link.label}>
                <a className={linkClass} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={footer.legalLabel}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9EBEFF]">{footer.legalLabel}</p>
          <ul className="mt-3 flex flex-col">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a className={linkClass} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
