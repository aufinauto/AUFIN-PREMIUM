import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/articles";
import { NAP, SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/poradna/${a.slug}` },
    openGraph: { title: `${a.title} | ICONcars`, description: a.description, type: "article" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    mainEntityOfPage: `${SITE_URL}/poradna/${a.slug}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <article className="mx-auto max-w-[760px] px-6 py-10 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-sans text-xs text-graphite-faint">
        <Link href="/poradna" className="underline-reveal hover:text-graphite">
          Poradna
        </Link>
      </p>
      <h1 className="mt-4 font-display text-4xl font-normal leading-[1.1] text-graphite balance sm:text-5xl">
        {a.title}
      </h1>
      <p className="mt-3 font-sans text-xs text-graphite-faint">
        {new Date(a.date).toLocaleDateString("cs-CZ")} · ICONcars
      </p>

      {a.sections.map((s) => (
        <section key={s.heading} className="mt-9">
          <h2 className="font-display text-2xl text-graphite sm:text-3xl">{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="mt-3 text-[16px] leading-relaxed text-graphite-soft">
              {p}
            </p>
          ))}
          {s.items ? (
            <ul className="mt-4 space-y-2">
              {s.items.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <span className="mt-3 h-px w-4 shrink-0 bg-accent" />
                  <span className="text-[15px] leading-relaxed text-graphite-soft">{it}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <div className="mt-12 border border-stone-200 bg-stone-50 p-6">
        <p className="font-display text-2xl text-graphite">Chcete vědět, kolik dostanete za své auto?</p>
        <p className="mt-2 text-[15px] text-graphite-soft">
          Ocenění je zdarma a nezávazné. Stačí základní údaje o voze.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/vykup-vozidel#poptavka"
            data-cta="poradna"
            className="inline-flex items-center justify-center rounded-full bg-graphite px-7 py-3.5 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent"
          >
            Zjistit výkupní cenu
          </Link>
          <a
            href={`tel:${NAP.phone}`}
            data-cta="poradna"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.08em] text-graphite transition-colors hover:border-graphite"
          >
            Zavolat {NAP.phoneDisplay}
          </a>
        </div>
      </div>
    </article>
  );
}
