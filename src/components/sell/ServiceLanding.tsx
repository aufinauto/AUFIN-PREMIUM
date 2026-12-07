import Link from "next/link";
import SellCarForm from "@/components/sell/SellCarForm";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { NAP, SITE_URL } from "@/lib/site";

export interface ServiceSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  /** Volitelná tabulka srovnání (první sloupec = řádek). */
  table?: { head: string[]; rows: string[][] };
}

interface ServiceLandingProps {
  path: string; // např. /vykup-vozidel/protiucet
  breadcrumb: string; // název v drobečkové navigaci
  eyebrow: string;
  h1: string;
  intro: string;
  bullets: string[];
  sections: ServiceSection[];
  faqs: { q: string; a: string }[];
  formTitle?: string;
  related?: { href: string; label: string; text: string }[];
}

const waHref = `https://wa.me/${NAP.phone.replace("+", "")}`;

export default function ServiceLanding({
  breadcrumb,
  eyebrow,
  h1,
  intro,
  bullets,
  sections,
  faqs,
  formTitle = "Zjistěte výkupní cenu svého vozu",
  related = [],
}: ServiceLandingProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Výkup vozidel", item: `${SITE_URL}/vykup-vozidel` },
          { "@type": "ListItem", position: 2, name: breadcrumb },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO + FORM */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-center">
          <nav aria-label="Drobečková navigace" className="mb-5 font-sans text-xs text-graphite-faint">
            <Link href="/vykup-vozidel" className="underline-reveal hover:text-graphite">
              Výkup vozidel
            </Link>
            <span className="mx-2">/</span>
            <span className="text-graphite-soft">{breadcrumb}</span>
          </nav>
          <p className="mb-4 font-sans text-xs uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
          <h1 className="max-w-xl font-display text-4xl font-normal leading-[1.08] text-graphite balance sm:text-5xl">
            {h1}
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-graphite-soft">{intro}</p>
          <ul className="mt-8 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-3 h-px w-4 shrink-0 bg-accent" />
                <span className="text-[15px] leading-relaxed text-graphite-soft">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-sans text-sm text-graphite-soft">
            <a href={`tel:${NAP.phone}`} className="underline-reveal text-graphite">
              {NAP.phoneDisplay}
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="underline-reveal text-graphite">
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <p className="mb-3 font-display text-2xl text-graphite">{formTitle}</p>
          <SellCarForm id="poptavka" />
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-[900px] space-y-12 px-6 py-12 lg:px-10 lg:py-16">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-3xl font-normal leading-[1.15] text-graphite sm:text-4xl">
                {s.title}
              </h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-[16px] leading-relaxed text-graphite-soft">
                  {p}
                </p>
              ))}
              {s.items ? (
                <ul className="mt-5 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-3 h-px w-4 shrink-0 bg-accent" />
                      <span className="text-[15px] leading-relaxed text-graphite-soft">{it}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.table ? (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} className="border-b border-stone-300 px-3 py-2 font-sans text-xs uppercase tracking-[0.1em] text-graphite-faint">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, i) => (
                            <td
                              key={i}
                              className={`border-b border-stone-200 px-3 py-3 align-top ${i === 0 ? "font-medium text-graphite" : "text-graphite-soft"}`}
                            >
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mx-auto max-w-[900px] px-6 py-12 lg:px-10 lg:py-16">
        <h2 className="mb-8 text-center font-display text-3xl font-normal leading-[1.15] text-graphite sm:text-4xl">
          Časté otázky
        </h2>
        <FaqAccordion items={faqs} />
      </div>

      {/* RELATED */}
      {related.length > 0 ? (
        <div className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group border border-stone-200 bg-surface p-6 transition-colors hover:border-graphite"
              >
                <p className="font-display text-xl text-graphite group-hover:text-accent">{r.label}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-graphite-soft">{r.text}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {/* CLOSING CTA */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 py-12 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="font-display text-3xl leading-tight">Chcete vědět, kolik za vůz dostanete?</p>
            <p className="mt-2 text-[15px] text-white/65">
              Ocenění je zdarma a nezávazné. Stačí základní údaje o voze.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#poptavka"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-graphite transition-colors hover:bg-accent hover:text-white"
            >
              Zjistit výkupní cenu
            </a>
            <a
              href={`tel:${NAP.phone}`}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/40 px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Zavolat {NAP.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
