import type { Metadata } from "next";
import ServiceLanding from "@/components/sell/ServiceLanding";

const title = "Ocenění auta zdarma | Kolik stojí vaše auto";
const description =
  "Ocenění auta zdarma a nezávazně. Pošlete údaje o voze a připravíme individuální nabídku. Vysvětlujeme, co ovlivňuje cenu a proč se výkupní cena liší od inzertní.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vykup-vozidel/oceneni-vozidla" },
  openGraph: { title: `${title} | ICONcars`, description },
};

const faqs = [
  {
    q: "Je ocenění opravdu zdarma?",
    a: "Ano. Ocenění je zdarma a nezávazné. Nemusíte auto prodat, ani když cenu dostanete.",
  },
  {
    q: "Dostanu cenu okamžitě po vyplnění formuláře?",
    a: "Ne, automatický odhad ceny záměrně nenabízíme. Cena auta závisí na stavu a výbavě, které z formuláře nezjistíme. Po prověření údajů se vám ozveme s individuální nabídkou.",
  },
  {
    q: "Čím si cenu urychlím a zpřesním?",
    a: "VIN, fotografie vozu (klidně přes WhatsApp), servisní historie a informace o případných závadách nebo poškození. Čím přesnější údaje pošlete, tím přesnější bude nabídka.",
  },
  {
    q: "Proč je výkupní cena nižší než cena v inzerátech?",
    a: "Inzertní cena je cena, kterou prodejce chce, ne za kterou se auto prodá. Výkup je naproti tomu rychlý, jistý a bez starostí s prohlídkami. Za tohle pohodlí je cena obvykle nižší než při úspěšném soukromém prodeji.",
  },
  {
    q: "Ocení i auto, které prodávat nechci hned?",
    a: "Ano. Ocenění se hodí i jako orientace před koupí nového auta, pro pojištění nebo pro rozhodnutí, jestli prodat teď, nebo počkat.",
  },
];

export default function OceneniVozidlaPage() {
  return (
    <ServiceLanding
      path="/vykup-vozidel/oceneni-vozidla"
      breadcrumb="Ocenění vozidla"
      eyebrow="Ocenění auta zdarma"
      h1="Ocenění auta zdarma: kolik je vaše auto opravdu hodné?"
      intro="Nevíte, za kolik auto prodat? Pošlete základní údaje a připravíme individuální nabídku. Nezávazně a zdarma, bez automatických odhadů, které neznají stav vašeho vozu."
      bullets={[
        "Individuální ocenění, ne anonymní kalkulačka",
        "Zdarma a nezávazně, prodat nemusíte",
        "Čím víc údajů (VIN, fotky), tím přesnější nabídka",
      ]}
      formTitle="Nechte si zdarma ocenit své auto"
      sections={[
        {
          title: "Co cenu auta ovlivňuje",
          items: [
            "značka, model, motorizace a výbava,",
            "rok výroby a nájezd kilometrů,",
            "technický stav, stav karoserie a interiéru,",
            "servisní historie a původ vozu,",
            "počet majitelů,",
            "aktuální poptávka na trhu.",
          ],
        },
        {
          title: "Výkupní cena, inzertní cena a cena soukromého prodeje",
          paragraphs: [
            "Cena z inzerátu na portálech není cena, za kterou se auto skutečně prodá. Jde o požadovanou cenu, a ta se při jednání často snižuje. Při soukromém prodeji můžete získat víc, ale musíte počítat s časem, prohlídkami a nejistotou.",
            "Výkup nabízí rychlost a jistotu. Cena bývá obvykle nižší než při úspěšném soukromém prodeji. Nezávazné ocenění vám dá konkrétní číslo, podle kterého se rozhodnete.",
          ],
        },
        {
          title: "Jak získat přesnější ocenění",
          items: [
            "uveďte VIN, usnadní ověření výbavy,",
            "pošlete fotky exteriéru, interiéru a případných závad,",
            "napište, jestli je auto servisováno, kolik má majitelů a zda bylo bouráno,",
            "uveďte, jestli je auto doplacené, nebo financované.",
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/vykup-vozidel/protiucet", label: "Protiúčet", text: "Hodnotu auta započtěte do nákupu jiného vozu." },
        { href: "/vykup-vozidel/leasingova-auta", label: "Auta na leasing a úvěr", text: "Ocenění financovaného vozu." },
        { href: "/vozy", label: "Nabídka vozů", text: "Podívejte se, co můžete získat výměnou." },
      ]}
    />
  );
}
