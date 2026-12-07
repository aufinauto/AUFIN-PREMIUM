import type { Metadata } from "next";
import Link from "next/link";
import SellCarForm from "@/components/sell/SellCarForm";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { NAP, SITE_URL } from "@/lib/site";

const title = "Výkup aut Praha | Rychle, férově a bez starostí";
const description =
  "Výkup aut v Praze a po celé ČR. Pošlete údaje o voze a připravíme individuální nabídku zdarma a nezávazně. Vykupujeme i auta na leasing nebo úvěr, smlouvu a přepis vyřešíme za vás.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vykup-vozidel" },
  openGraph: {
    title: `${title} | ICONcars`,
    description,
  },
};

const steps = [
  {
    title: "Pošlete údaje o voze",
    description: "Značka, model, rok, nájezd a telefon. VIN a cenová představa jsou nepovinné.",
  },
  {
    title: "Ozveme se s nabídkou",
    description: "Po prověření údajů vám připravíme individuální nabídku, zdarma a nezávazně.",
  },
  {
    title: "Dohodneme předání",
    description: "Prohlédneme vůz, podepíšeme smlouvu, vyřešíme platbu a přepis.",
  },
];

const advantages = [
  {
    title: "Individuální ocenění",
    text: "Každý vůz posuzujeme zvlášť podle stavu, historie a poptávky na trhu, ne podle anonymního automatu.",
  },
  {
    title: "Přehledný postup",
    text: "Víte, co se bude dít v každém kroku. Nabídka je nezávazná a rozhodnutí je na vás.",
  },
  {
    title: "Administrativu řešíme my",
    text: "Smlouvu, přepis vozidla i související papírování vyřídíme za vás.",
  },
  {
    title: "Vykoupíme i financovaný vůz",
    text: "Vykupujeme i auta na úvěr nebo leasing. Podmínky domluvíme individuálně.",
  },
];

const situations = [
  {
    href: "/vykup-vozidel/leasingova-auta",
    label: "Auto na leasing nebo úvěr",
    text: "Vykupujeme i vozy, které jsou na leasing nebo úvěr.",
  },
  {
    href: "/vykup-vozidel/protiucet",
    label: "Protiúčet",
    text: "Vaše auto proti vozu z naší nabídky, doplatíte jen rozdíl.",
  },
  {
    href: "/vykup-vozidel/firemni-vozy",
    label: "Firemní vozy",
    text: "Výkup vozů firem a podnikatelů, včetně vozů s odpočtem DPH.",
  },
  {
    href: "/vykup-vozidel/oceneni-vozidla",
    label: "Ocenění auta zdarma",
    text: "Co ovlivňuje cenu a jak získat přesnější nabídku.",
  },
];

const priceFactors = [
  "Značka, model a motorizace",
  "Rok výroby a nájezd kilometrů",
  "Technický stav, karoserie a interiér",
  "Výbava a servisní historie",
  "Původ vozidla a počet majitelů",
  "Aktuální situace na trhu",
];

const faqs = [
  {
    q: "Jak rychle dokážete auto vykoupit?",
    a: "Ve většině případů dokážeme výkup dokončit během jednoho pracovního dne, pokud máte k dispozici všechny potřebné dokumenty a nevzniknou komplikace, například s doplacením financování.",
  },
  {
    q: "Je ocenění auta zdarma?",
    a: "Ano. Ocenění vozu je zdarma a nezávazné. Odeslání formuláře ani prvotní posouzení vás k ničemu nezavazuje a je jen na vás, zda nabídku přijmete.",
  },
  {
    q: "Dostanu cenu hned po odeslání formuláře?",
    a: "Automatický odhad ceny nenabízíme, protože cena závisí na stavu vozu, který z formuláře nepoznáme. Po prověření údajů se vám ozveme s individuální nabídkou.",
  },
  {
    q: "Vykupujete jen prémiová auta?",
    a: "Ne. Naší specializací jsou prémiové a sportovní vozy, ale vykupujeme i běžné kvalitní ojeté vozy, například Škoda, Volkswagen, CUPRA a další. O zájmu rozhoduje stav, historie a poptávka na trhu.",
  },
  {
    q: "Musím přijet s autem do Prahy?",
    a: "K prvnímu posouzení stačí vyplnit krátký formulář. S výkupem pomáháme zákazníkům z celé České republiky, prohlídku a předání vozu domluvíme individuálně.",
  },
  {
    q: "Vykupujete auta na úvěr nebo leasing?",
    a: "Ano, vykupujeme i auta na úvěr nebo leasing. Konkrétní podmínky domluvíme individuálně po prvním posouzení.",
  },
  {
    q: "Vykupujete havarovaná auta?",
    a: "Ano, vykupujeme i havarovaná a poškozená auta. Pošlete nám informace o voze, ozveme se vám a o stavu se podrobně domluvíme. Poté připravíme individuální nabídku.",
  },
  {
    q: "Může se cena po prohlídce změnit?",
    a: "Nabídka vychází z údajů, které nám pošlete. Pokud se stav vozu při prohlídce liší od popisu, otevřeně si to spolu vysvětlíme a o ceně se domluvíme. Čím přesnější údaje a fotky pošlete, tím je to méně pravděpodobné.",
  },
  {
    q: "Jaké dokumenty potřebuji k výkupu?",
    a: "Přesný seznam dokumentů se liší podle toho, zda vůz prodáváte jako soukromá osoba nebo firma a zda je doplacený. Probereme to individuálně po prvotním posouzení.",
  },
  {
    q: "Kdy dostanu peníze za auto?",
    a: "Ve většině případů do jednoho pracovního dne. Platba probíhá většinou bankovním převodem, po individuální domluvě je možná i platba v hotovosti.",
  },
  {
    q: "Vyřídíte přepis vozidla?",
    a: "Ano. Přepis vozidla a související administrativu vyřídíme my v rámci výkupu, nemusíte nic dalšího zařizovat.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Výkup automobilů",
      serviceType: "Výkup ojetých vozidel",
      url: `${SITE_URL}/vykup-vozidel`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Praha" },
        { "@type": "Country", name: "Česká republika" },
      ],
      description,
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

const waHref = `https://wa.me/${NAP.phone.replace("+", "")}`;

export default function VykupVozidelPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO + FORMULÁŘ */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-center">
          <h1 className="max-w-xl font-display text-5xl font-normal leading-[1.05] text-graphite balance sm:text-6xl">
            Výkup aut v Praze. Rychle, férově a bez starostí.
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-graphite-soft">
            Vykupujeme prémiové i běžné ojeté vozy v Praze a po celé ČR. Pošlete
            základní údaje a připravíme individuální nabídku. Smlouvu, platbu i
            přepis vyřešíme za vás.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "Ocenění zdarma a nezávazně",
              "Peníze ve většině případů do 1 pracovního dne",
              "Přepis a administrativu vyřídíme my",
              "Vykupujeme i auta na úvěr nebo leasing",
            ].map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span className="h-px w-4 shrink-0 bg-accent" />
                <span className="text-[15px] text-graphite-soft">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#poptavka"
              data-cta="vykup_hero"
              className="inline-flex items-center justify-center rounded-full bg-graphite px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-accent lg:hidden"
            >
              Zjistit výkupní cenu
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="vykup_hero"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 px-7 py-4 font-sans text-sm uppercase tracking-[0.08em] text-graphite transition-colors hover:border-graphite"
            >
              Napsat na WhatsApp
            </a>
            <a
              href={`tel:${NAP.phone}`}
              data-cta="vykup_hero"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 px-7 py-4 font-sans text-sm uppercase tracking-[0.08em] text-graphite transition-colors hover:border-graphite"
            >
              Zavolat
            </a>
          </div>
        </div>

        <div>
          <p className="mb-3 font-display text-2xl text-graphite">Zjistěte výkupní cenu svého vozu</p>
          <SellCarForm id="poptavka" />
        </div>
      </div>

      {/* PROČ NÁM */}
      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-16">
          <h2 className="font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
            Proč prodat auto právě nám
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((a) => (
              <div key={a.title}>
                <span className="block h-px w-8 bg-accent" />
                <h3 className="mt-4 font-display text-xl text-graphite">{a.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite-soft">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POSTUP */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-16">
        <h2 className="font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
          Jak výkup probíhá
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span className="font-display text-3xl text-accent">{i + 1}</span>
              <div>
                <h3 className="font-display text-xl text-graphite">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CO VYKUPUJEME + CENA */}
      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-12 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-16">
          <div>
            <h2 className="font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
              Co vykupujeme
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-graphite-soft">
              Specializujeme se na prémiové a sportovní vozy, například BMW,
              Mercedes-Benz, Audi nebo Porsche. Ale zajímají nás i běžné kvalitní
              ojeté vozy, třeba Škoda, Volkswagen, CUPRA, Volvo nebo Land Rover.
              O zájmu rozhoduje stav, historie a poptávka na trhu, ne logo na
              kapotě. Otevřeně vám řekneme, jestli a za kolik můžeme vůz koupit.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-normal leading-[1.15] text-graphite sm:text-4xl">
              Co ovlivňuje výkupní cenu
            </h2>
            <ul className="mt-6 space-y-3">
              {priceFactors.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-3 h-px w-4 shrink-0 bg-accent" />
                  <span className="text-[15px] leading-relaxed text-graphite-soft">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SITUACE */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-16">
        <h2 className="font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
          Máte specifickou situaci?
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {situations.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group border border-stone-200 bg-surface p-6 transition-colors hover:border-graphite"
            >
              <p className="font-display text-xl text-graphite group-hover:text-accent">{s.label}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite-soft">{s.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-[900px] px-6 py-12 lg:px-10 lg:py-16">
          <h2 className="mb-10 text-center font-display text-4xl font-normal leading-[1.1] text-graphite sm:text-5xl">
            Časté otázky k výkupu
          </h2>
          <FaqAccordion items={faqs} />
          <p className="mt-10 text-center text-[15px] text-graphite-soft">
            Máte jinou otázku? Napište nám na{" "}
            <a href={`mailto:${NAP.email}`} className="underline-reveal text-graphite">
              {NAP.email}
            </a>{" "}
            nebo zavolejte na{" "}
            <a href={`tel:${NAP.phone}`} className="underline-reveal text-graphite">
              {NAP.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      {/* ZÁVĚREČNÁ VÝZVA */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 py-12 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="font-display text-3xl leading-tight">Kolik dostanete za své auto?</p>
            <p className="mt-2 text-[15px] text-white/65">
              Stačí základní údaje. Ocenění je zdarma a nezávazné.
            </p>
          </div>
          <a
            href="#poptavka"
            data-cta="vykup_zaver"
            className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-white px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-graphite transition-colors hover:bg-accent hover:text-white sm:w-auto"
          >
            Zjistit výkupní cenu
          </a>
        </div>
      </div>
    </div>
  );
}
