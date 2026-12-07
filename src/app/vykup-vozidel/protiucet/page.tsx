import type { Metadata } from "next";
import ServiceLanding from "@/components/sell/ServiceLanding";

const title = "Protiúčet auta | Výměna vašeho vozu za jiný";
const description =
  "Protiúčet: vaše současné auto vám započteme proti ceně vozu z naší nabídky a doplatíte jen rozdíl. Bez inzerce, bez prohlídek zájemců. Vysvětlujeme, jak to funguje.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vykup-vozidel/protiucet" },
  openGraph: { title: `${title} | ICONcars`, description },
};

const faqs = [
  {
    q: "Co je protiúčet auta?",
    a: "Je to způsob, jak místo prodeje za peníze auto vyměnit. Hodnotu vašeho vozu odečteme od ceny vozu, který od nás kupujete, a doplatíte rozdíl.",
  },
  {
    q: "Musím si vybrat auto z vaší nabídky?",
    a: "Ano, protiúčet se vztahuje k nákupu vozu z naší nabídky. Pokud hledáte konkrétní vůz, který nemáme, napište nám a můžeme ho společně řešit.",
  },
  {
    q: "Mohu rozdíl v ceně financovat?",
    a: "Ano, rozdíl lze financovat. Podmínky závisí na schválení finančním partnerem. Orientační splátku si spočítáte v kalkulačce na stránce Financování.",
  },
  {
    q: "Funguje protiúčet i u auta na leasing nebo úvěr?",
    a: "Může. Nejdřív je potřeba vyřešit zůstatek financování. Postup popisujeme na stránce o výkupu aut na leasing a úvěr.",
  },
  {
    q: "Je výhodnější protiúčet, nebo prodej za peníze?",
    a: "Záleží na tom, co chcete. Protiúčet šetří čas a jednu transakci, prodej za peníze vám nechává volnost při výběru nového auta. Nezávazně spočítáme obě varianty.",
  },
];

export default function ProtiucetPage() {
  return (
    <ServiceLanding
      path="/vykup-vozidel/protiucet"
      breadcrumb="Protiúčet"
      eyebrow="Protiúčet"
      h1="Protiúčet: vaše auto proti vozu z naší nabídky"
      intro="Chcete vyměnit auto za jiné a nemít starost s inzerátem? Vaše současné auto ocení, započteme proti ceně vozu, který se vám líbí, a doplatíte jen rozdíl."
      bullets={[
        "Prodej a nákup v jedné transakci",
        "Bez inzerce a prohlídek se zájemci",
        "Rozdíl v ceně můžete financovat",
      ]}
      formTitle="Nechte si ocenit auto pro protiúčet"
      sections={[
        {
          title: "Jak protiúčet funguje",
          items: [
            "Vyberete si vůz z naší nabídky a pošlete nám údaje o svém současném autě.",
            "Váš vůz individuálně ocení a nabídneme vám cenu, kterou započteme.",
            "Rozdíl mezi cenou vybraného vozu a hodnotou vašeho auta doplatíte, hotově, převodem, nebo s financováním.",
            "Přepis a administrativu vyřídíme my.",
          ],
        },
        {
          title: "Protiúčet, výkup, nebo vlastní inzerát",
          table: {
            head: ["", "Protiúčet", "Výkup za peníze", "Vlastní inzerát"],
            rows: [
              ["Čas", "krátký, jedna transakce", "krátký", "týdny i měsíce"],
              ["Komunikace se zájemci", "není potřeba", "není potřeba", "časově náročná"],
              ["Cena", "individuální, bez nákladů na inzerci", "individuální", "často vyšší, ale nejistá"],
              ["Nové auto", "řeší se najednou", "řešíte zvlášť", "řešíte zvlášť"],
            ],
          },
          paragraphs: [
            "Výkup a protiúčet jsou rychlejší a jistější, ale cena bývá nižší než při úspěšném soukromém prodeji. Za pohodlí se platí. Řekneme vám otevřeně, jak to vychází u vašeho auta.",
          ],
        },
        {
          title: "Pro koho se protiúčet hodí",
          items: [
            "Pro ty, kdo chtějí rychle přejít do jiného auta a nechtějí inzerovat.",
            "Pro majitele, kteří nechtějí řešit prohlídky a vyjednávání s cizími lidmi.",
            "Pro každého, kdo chce mít jasnou cenu předem, než se rozhodne.",
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/vozy", label: "Aktuální nabídka vozů", text: "Prohlédněte si vozy, které můžete získat protiúčtem." },
        { href: "/financovani", label: "Financování", text: "Spočítejte si orientační splátku rozdílu v ceně." },
        { href: "/vykup-vozidel/leasingova-auta", label: "Auta na leasing a úvěr", text: "Co dělat, když auto ještě splácíte." },
      ]}
    />
  );
}
