import type { Metadata } from "next";
import { getAllCars, getCarBySlug } from "@/lib/cars-data";
import Reveal from "@/components/ui/Reveal";
import PhotoImage from "@/components/ui/PhotoImage";
import FinanceCalculator from "@/components/finance/FinanceCalculator";
import FinanceForm from "@/components/finance/FinanceForm";
import FaqAccordion from "@/components/ui/FaqAccordion";

const description =
  "Financování ojetého auta v Praze: úvěr nebo leasing pro soukromé osoby, OSVČ i firmy. Spočítejte si orientační splátku a pošlete nezávaznou poptávku, ozveme se s individuální nabídkou.";
const title = "Financování ojetého auta v Praze | Úvěr i leasing";

const faqs = [
  {
    q: "Kdo financování poskytuje?",
    a: "ICONcars (Dejvetech s.r.o.) financování sama neposkytuje ani nezprostředkovává. Vaši poptávku předáváme partnerovi, který financování nabízí. Podmínky nabídky a schválení určuje tento partner po posouzení vaší žádosti.",
  },
  {
    q: "Je kalkulačka závazná?",
    a: "Ne. Výpočet je orientační a nepředstavuje závaznou nabídku. Skutečná splátka závisí na vybraném partnerovi, ceně vozu, akontaci, době splácení a posouzení žadatele.",
  },
  {
    q: "Pro koho je financování určené?",
    a: "Pro soukromé osoby i pro firmy a podnikatele. U firem se k poptávce uvádí IČO, u OSVČ a firem se může řešit i odpočet DPH.",
  },
  {
    q: "Mohu financovat auto, které není z vaší nabídky?",
    a: "Ano, rádi zajistíme financování i pro vůz, který není z naší nabídky. Napište nám údaje o voze v poznámce poptávky.",
  },
  {
    q: "Jak rychle se vám ozvete?",
    a: "Na poptávku obvykle reagujeme do 24 hodin v pracovní dny.",
  },
  {
    q: "Je poptávka závazná?",
    a: "Ne. Odesláním formuláře se k ničemu nezavazujete. Teprve po schválení a podpisu smlouvy vzniká závazek.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const steps = [
  { title: "Spočítáte orientační splátku", text: "V kalkulačce si nastavíte cenu, akontaci a dobu splácení." },
  { title: "Pošlete nezávaznou poptávku", text: "Uvedete kontakt, případně vybraný vůz. Registrace není potřeba." },
  { title: "Ozveme se s nabídkou", text: "Společně probereme možnosti a připravíme individuální nabídku financování." },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/financovani" },
  openGraph: {
    title: `${title} | ICONcars`,
    description,
  },
};

const benefits = [
  "Individuální nastavení akontace",
  "Možnost různých délek financování",
  "Financování pro fyzické osoby i firmy",
  "Financování vozů s odpočtem DPH",
];

export default async function FinancovaniPage({
  searchParams,
}: {
  searchParams: Promise<{ vuz?: string }>;
}) {
  const { vuz } = await searchParams;
  const [selectedCar, cars] = await Promise.all([
    vuz ? getCarBySlug(vuz) : Promise.resolve(undefined),
    getAllCars(),
  ]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-8 lg:px-16 lg:py-16">
          <Reveal>
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.22em] text-accent">
              Financování
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-md font-display text-5xl font-normal leading-[1.05] text-graphite balance sm:text-6xl">
              Financování ojetého auta v Praze
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-graphite-soft">
              Úvěr nebo leasing pro soukromé osoby, OSVČ i firmy. Spočítejte si
              orientační splátku a pošlete nezávaznou poptávku. Spolupracujeme s
              bankovními a leasingovými partnery a ozveme se s individuální
              nabídkou, i pro vůz, který není z naší nabídky.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <a
              href="#poptavka"
              data-cta="financovani_hero"
              className="inline-flex items-center justify-center rounded-full bg-graphite px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-accent"
            >
              Zjistit možnosti financování
            </a>
          </Reveal>
        </div>
        <Reveal y={0} className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
          <PhotoImage
            src="/images/sections/finance-mercedes-new-hq.jpg"
            alt="Financování vozu"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full object-cover object-center"
          quality={95}
        />
        </Reveal>
      </div>

      <div className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-[1440px] px-6 py-6 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal y={0}>
              <FinanceCalculator
                initialPrice={selectedCar?.price ?? 1000000}
                priceEditable={!selectedCar}
                ctaHref="#poptavka"
                ctaLabel="Přejít na poptávku"
              />
            </Reveal>

            <div>
              <Reveal>
                <p className="font-sans text-xs uppercase tracking-[0.22em] text-accent">
                  Kalkulačka
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-4 max-w-md font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
                  Kalkulačka splátek auta
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-graphite-soft">
                  {selectedCar ? (
                    <>
                      Kalkulačka je předvyplněna cenou vozu{" "}
                      <span className="text-graphite">
                        {selectedCar.brand} {selectedCar.model}
                      </span>
                      .{" "}
                    </>
                  ) : null}
                  Financování zajišťujeme ve spolupráci s prověřenými
                  bankovními a leasingovými partnery. Ke každé poptávce
                  přistupujeme individuálně a najdeme řešení, které odpovídá
                  vašim možnostem.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <ul className="mt-8 space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-3 h-px w-4 shrink-0 bg-accent" />
                      <span className="text-[15px] leading-relaxed text-graphite-soft">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10 lg:py-14">
        <h2 className="font-display text-3xl font-normal leading-[1.15] text-graphite sm:text-4xl">
          Jak financování funguje
        </h2>
        <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="font-display text-3xl text-accent">{i + 1}</span>
              <div>
                <h3 className="font-display text-xl text-graphite">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-graphite-faint">
          Výpočet v kalkulačce je orientační a nepředstavuje závaznou nabídku. ICONcars (Dejvetech s.r.o.)
          financování sama neposkytuje ani nezprostředkovává, vaši poptávku pouze předáváme partnerovi.
          Podmínky financování a jeho schválení určuje tento partner po posouzení žádosti.
        </p>
      </section>

      <div id="poptavka" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-6 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="font-sans text-xs uppercase tracking-[0.22em] text-accent">
                Poptávka
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-md font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
                Nezávazně nás kontaktujte
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-graphite-soft">
                Vyplňte formulář a do 24 hodin se vám ozveme s orientační
                nabídkou financování. Preferujete telefon? Zavolejte nám na{" "}
                <a href="tel:+420704901148" className="underline-reveal text-graphite">
                  +420 704 901 148
                </a>{" "}
                nebo napište na{" "}
                <a href="mailto:zakaznik.iconcars@gmail.com" className="underline-reveal text-graphite">
                  zakaznik.iconcars@gmail.com
                </a>
                .
              </p>
            </Reveal>
            <Reveal delay={0.15} y={0} className="relative mt-10 aspect-[4/3] overflow-hidden">
              <PhotoImage
                src="/images/sections/finance-interior-hq.jpg"
                alt="Interiér vozu"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full"
          quality={95}
        />
            </Reveal>
          </div>

          <Reveal y={0} delay={0.05}>
            <FinanceForm cars={cars} preselectedCarSlug={selectedCar?.slug} />
          </Reveal>
        </div>
      </div>

      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-[900px] px-6 py-12 lg:px-10 lg:py-16">
          <h2 className="mb-8 text-center font-display text-3xl font-normal leading-[1.15] text-graphite sm:text-4xl">
            Časté otázky k financování
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
