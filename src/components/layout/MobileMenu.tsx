"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { NAP } from "@/lib/site";
import HomeLogoLink from "@/components/ui/HomeLogoLink";
import LogoMark from "@/components/ui/LogoMark";

interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}

export default function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  const pathname = usePathname();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
        >
          <div className="flex h-20 items-center justify-between px-6">
            <HomeLogoLink
              onNavigate={onClose}
              className="flex items-center gap-2.5 font-sans text-xl tracking-tight text-graphite transition-opacity duration-300 hover:opacity-70"
            >
              <LogoMark className="h-8 w-8" />
              <span>
                <span className="font-extrabold">ICON</span>
                <span className="font-light">cars</span>
              </span>
            </HomeLogoLink>
            <button
              type="button"
              aria-label="Zavřít menu"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center text-graphite"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-8">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.5 }}
              className="mb-5 font-sans text-[11px] uppercase tracking-[0.28em] text-accent"
            >
              Menu
            </motion.p>
            {links.map((link, i) => {
              const active = pathname === link.href || pathname?.startsWith(link.href + "/");
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block py-[11px] font-display text-[40px] leading-[1.05] tracking-tight transition-all duration-300 hover:translate-x-1.5 ${
                      active ? "italic text-accent" : "text-graphite hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="rounded-t-[2rem] bg-stone-100 px-6 pb-8 pt-7"
          >
            <Link
              href="/vykup-vozidel"
              onClick={onClose}
              className="flex items-center justify-center rounded-full bg-graphite px-6 py-[18px] font-sans text-sm uppercase tracking-[0.12em] text-white transition-colors hover:bg-accent"
            >
              Nabídnout vůz
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={`tel:${NAP.phone}`}
                className="flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-surface px-4 py-3.5 font-sans text-[13px] text-graphite"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
                Zavolat
              </a>
              <a
                href={`mailto:${NAP.email}`}
                className="flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-surface px-4 py-3.5 font-sans text-[13px] text-graphite"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                E-mail
              </a>
            </div>

          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
