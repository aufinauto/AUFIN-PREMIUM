import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";

const title = "Poradna: prodej a výkup auta";
const description =
  "Praktické rady k prodeji auta: výkup, nebo soukromý prodej, co ovlivňuje cenu, jaké doklady připravit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/poradna" },
  openGraph: { title: `${title} | ICONcars`, description },
};

export default function PoradnaPage() {
  return (
    <div className="mx-auto max-w-[900px] px-6 py-10 lg:px-10 lg:py-16">
      <h1 className="font-display text-5xl font-normal leading-[1.05] text-graphite sm:text-6xl">
        Poradna k prodeji auta
      </h1>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-graphite-soft">
        Stručně a bez omáčky. Praktické informace pro každého, kdo zvažuje prodej nebo výkup auta.
      </p>
      <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
        {articles.map((a) => (
          <Link key={a.slug} href={`/poradna/${a.slug}`} className="group block py-6">
            <h2 className="font-display text-2xl text-graphite transition-colors group-hover:text-accent">
              {a.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">{a.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
