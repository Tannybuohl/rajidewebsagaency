"use client";

import Link from "next/link";
import { SocialIcons } from "@/components/ui";
import { STUDIO_EMAIL } from "@/lib/site";

const navLinks = [
  { name: "Work", href: "/#work" },
  { name: "Services", href: "/#services" },
  { name: "Studio", href: "/#studio" },
  { name: "Process", href: "/#process" },
  { name: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-studio">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.16em] text-ink uppercase">
              Raji Dewebs
            </p>
            <p className="mt-3 text-sm text-mute">
              Digital Design & Development Studio
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
              Available for projects
            </p>
          </div>

          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm text-ink transition-colors hover:text-mute"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="break-all text-sm text-ink transition-colors hover:text-mute"
            >
              {STUDIO_EMAIL}
            </a>
            <SocialIcons className="mt-6" />
          </div>
        </div>

        <p className="mt-16 overflow-hidden border-t border-line pt-8 font-display text-[11vw] leading-none font-semibold tracking-[-0.05em] text-ink select-none sm:text-[12vw]">
          RAJI DEWEBS
        </p>
        <div className="mt-8 flex flex-col gap-3 text-sm text-mute sm:flex-row sm:justify-between">
          <p>© 2026 Raji Dewebs</p>
          <p>Lagos, Nigeria · Available worldwide</p>
        </div>
      </div>
    </footer>
  );
}
