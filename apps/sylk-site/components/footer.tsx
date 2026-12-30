import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Mail, Phone } from "lucide-react";
import { LEGAL_LINES, SITE } from "@/lib/site";

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.475-.9 1.637-1.85 3.37-1.85 3.605 0 4.268 2.372 4.268 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="overflow-x-hidden border-t border-deep-200/20 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start">
          <div className="flex w-full min-w-0 max-w-sm flex-col gap-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/logo.jpg" alt="SYLK Conseils Logo" width={230} height={230} className="object-cover" />
              <div>
                <p className="text-base font-semibold leading-tight text-deep-800">{SITE.name}</p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-deep-500">{SITE.tagline}</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-deep-700/60">
              Cabinet indépendant en gestion de patrimoine — optimisation fiscale, retraite & transmission.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center bg-deep-50 text-deep-500 transition-all duration-300 hover:bg-deep-100 hover:text-deep-700"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center bg-deep-50 text-deep-500 transition-all duration-300 hover:bg-deep-100 hover:text-deep-700"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div className="grid w-full gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <div>
              <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-deep-400">Navigation</h3>
              <ul className="space-y-3">
                {[
                  { name: "Accueil", href: "/" },
                  { name: "Diagnostic", href: "/consultation" },
                  { name: "Expertises", href: "/expertises" },
                  { name: "Blog", href: "/blog" },
                  { name: "Le Cabinet", href: "/le-cabinet" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-deep-700/60 transition-colors hover:text-deep-800">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-deep-400">Expertises</h3>
              <ul className="space-y-3">
                {[
                  { name: "Fiscalité", href: "/expertises/fiscalite" },
                  { name: "Patrimoine", href: "/expertises/patrimoine" },
                  { name: "Consultation", href: "/consultation" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-deep-700/60 transition-colors hover:text-deep-800">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-deep-400">Contact</h3>
              <ul className="space-y-3">
                <li>
                  <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 text-sm text-deep-700/60 hover:text-deep-800">
                    <Phone size={13} className="shrink-0 text-deep-400" />
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-sm text-deep-700/60 hover:text-deep-800">
                    <Mail size={13} className="shrink-0 text-deep-400" />
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.calendlyFooter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-deep-700 hover:text-deep-800"
                  >
                    <Calendar size={13} className="shrink-0 text-deep-400" />
                    Réserver un appel
                    <ArrowUpRight size={11} className="text-deep-400" />
                  </a>
                </li>
                <li>
                  <a
                    href={`https://${SITE.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-deep-700/60 hover:text-deep-800"
                  >
                    <span className="w-[13px]" />
                    {SITE.domain}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-deep-200/20 pt-6">
          <div className="mb-4 space-y-2 text-[11px] leading-relaxed text-deep-400">
            {LEGAL_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-[11px] text-deep-400">© 2026 {SITE.name}. Tous droits réservés.</p>
            <div className="flex items-center gap-4 text-[11px] text-deep-400">
              <Link href="/mentions-legales" className="hover:text-deep-700">
                Mentions Légales
              </Link>
              <span className="h-3 w-px bg-deep-200" />
              <Link href="/cgu" className="hover:text-deep-700">
                CGU
              </Link>
              <span className="h-3 w-px bg-deep-200" />
              <span>Siège social : Lyon</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
