"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import HomeLogoLink from "@/components/ui/HomeLogoLink";
import LogoMark from "@/components/ui/LogoMark";
import { CONSENT_OPEN_EVENT } from "@/lib/analytics";

const columns = [
  {
    title: "Navigace",
    links: [
      { href: "/vozy", label: "Vozy" },
      { href: "/financovani", label: "Financování" },
      { href: "/vykup-vozidel", label: "Výkup vozidel" },
      { href: "/vykup-vozidel/oceneni-vozidla", label: "Ocenění auta zdarma" },
      { href: "/vykup-vozidel/protiucet", label: "Protiúčet" },
      { href: "/vykup-vozidel/leasingova-auta", label: "Auta na leasing a úvěr" },
      { href: "/vykup-vozidel/firemni-vozy", label: "Firemní vozy" },
      { href: "/poradna", label: "Poradna" },
      { href: "/o-nas", label: "O nás" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    title: "Kontakt",
    links: [
      {
        href: "tel:+420704901148",
        label: "+420 704 901 148",
        icon: "phone"
      },
      {
        href: "mailto:zakaznik.iconcars@gmail.com",
        label: "zakaznik.iconcars@gmail.com",
        icon: "email"
      },
      {
        href: "https://wa.me/420704901148",
        label: "WhatsApp",
        external: true,
        icon: "whatsapp"
      },
      {
        href: "https://www.instagram.com/iconcars.cz/",
        label: "Instagram",
        external: true,
        icon: "instagram"
      },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:py-20 lg:px-10">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-14">
          <div className="col-span-2 lg:col-span-1">
            <HomeLogoLink className="flex items-center gap-3 font-sans text-[26px] tracking-tight transition-opacity duration-300 hover:opacity-70">
              <LogoMark className="h-10 w-10" circle="#ffffff" wheel="#17181a" />
              <span>
                <span className="font-extrabold">ICON</span>
                <span className="font-light">cars</span>
              </span>
            </HomeLogoLink>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              ICONcars je pražský prodejce prémiových a sportovních vozů.
              Nabízíme prověřené ojeté vozy, výkup automobilů po celé ČR,
              financování, protiúčet a kompletní administrativu.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-sans text-xs uppercase tracking-[0.18em] text-white/40">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                      className="underline-reveal flex items-center gap-2 font-sans text-[14px] text-white/75 transition-colors hover:text-white"
                    >
                      {"icon" in link && link.icon && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0">
                          {link.icon === "phone" && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />}
                          {link.icon === "email" && <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />}
                          {link.icon === "email" && <polyline points="22 6 12 13 2 6" />}
                          {link.icon === "whatsapp" && <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />}
                          {link.icon === "instagram" && (
                            <>
                              <rect x="2" y="2" width="20" height="20" rx="5" />
                              <circle cx="12" cy="12" r="4" />
                              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                            </>
                          )}
                        </svg>
                      )}
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 font-sans text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} ICONcars. Všechna práva vyhrazena. —
            Dejvetech s.r.o., IČO 22491872, DIČ CZ22491872, Humpolecká 1886/26,
            Krč, 140 00 Praha, spisová značka C 417382/MSPH Městský soud v Praze.{" "}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
              className="underline underline-offset-2 transition-colors hover:text-white/80"
            >
              Nastavení cookies
            </button>{" "}
            <Link
              href="/admin"
              aria-label="Administrace"
              className="text-base text-white/50 transition-colors hover:text-white/90"
            >
              ●
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
