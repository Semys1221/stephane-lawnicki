"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NAV_EXPERTISES } from "@/lib/site";

export function Navbar() {
  const [openExpertises, setOpenExpertises] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);

  useEffect(() => {
    const close = () => setOpenExpertises(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-transparent bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 py-2 md:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <Image
            src="/img/funnel-logo-circle.webp"
            alt="SYLK Conseils"
            width={28}
            height={28}
            className="h-7 w-7 rounded-full ring-1 ring-marketing-border transition-all group-hover:ring-marketing-foreground/25"
          />
          <span className="font-serif text-sm font-normal tracking-widest text-marketing-foreground transition-colors group-hover:text-marketing-foreground/80">
            SYLK Conseils
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <Link
            href="/"
            className="inline-flex h-9 items-center px-3 py-1.5 text-sm font-normal text-marketing-muted transition-colors hover:bg-marketing-surface-subtle hover:text-marketing-foreground"
          >
            Accueil
          </Link>
          <div className="relative">
            <button
              type="button"
              aria-expanded={openExpertises}
              onClick={(event) => {
                event.stopPropagation();
                setOpenExpertises((value) => !value);
              }}
              className="inline-flex h-9 items-center px-3 py-1.5 text-sm font-normal text-marketing-muted transition-colors hover:bg-marketing-surface-subtle hover:text-marketing-foreground"
            >
              Expertises
              <ChevronDown className="relative top-px ml-1 size-3" />
            </button>
            {openExpertises && (
              <div
                role="menu"
                className="absolute left-0 top-full z-50 mt-1.5 min-w-[230px] border border-marketing-border bg-white p-1.5 shadow-[0_8px_30px_rgba(11,31,51,0.1)]"
              >
                {NAV_EXPERTISES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    className="block px-3 py-2 text-sm text-marketing-muted hover:bg-marketing-surface-subtle hover:text-marketing-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/le-cabinet"
            className="inline-flex h-9 items-center px-3 py-1.5 text-sm font-normal text-marketing-muted transition-colors hover:bg-marketing-surface-subtle hover:text-marketing-foreground"
          >
            Cabinet
          </Link>
          <Link
            href="/blog"
            className="inline-flex h-9 items-center px-3 py-1.5 text-sm font-normal text-marketing-muted transition-colors hover:bg-marketing-surface-subtle hover:text-marketing-foreground"
          >
            Blog
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-8 items-center justify-center text-marketing-muted md:hidden"
          aria-expanded={openMobile}
          aria-label="Ouvrir le menu"
          onClick={() => setOpenMobile((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
          </span>
        </button>
      </div>

      {openMobile && (
        <div className="border-t border-marketing-border bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <Link href="/" className="px-2 py-2 text-sm text-marketing-muted" onClick={() => setOpenMobile(false)}>
              Accueil
            </Link>
            {NAV_EXPERTISES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-2 py-2 text-sm text-marketing-muted"
                onClick={() => setOpenMobile(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/le-cabinet" className="px-2 py-2 text-sm text-marketing-muted" onClick={() => setOpenMobile(false)}>
              Cabinet
            </Link>
            <Link href="/blog" className="px-2 py-2 text-sm text-marketing-muted" onClick={() => setOpenMobile(false)}>
              Blog
            </Link>
            <Link href="/consultation" className="px-2 py-2 text-sm text-marketing-muted" onClick={() => setOpenMobile(false)}>
              Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
