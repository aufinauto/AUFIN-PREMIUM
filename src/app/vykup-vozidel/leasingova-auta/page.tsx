import type { Metadata } from "next";
import ServiceLanding from "@/components/sell/ServiceLanding";

const title = "Výkup aut na leasing nebo úvěr";
const description =
  "Vykupujeme i auta, která jsou na leasing nebo úvěr. Pošlete údaje o voze a ozveme se s individuální nabídkou, zdarma a nezávazně.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vykup-vozidel/leasingova-auta" },
  openGraph: { title: `${title} | ICONcars`, description },
};

const faqs = [
  {
    q: "Vykupujete auta na leasing nebo úvěr?",
    a: "Ano, vykupujeme i auta na leasing nebo úvěr. Konkrétní podmínky domluvíme individuálně po prvním posouzení.",
  },
  {
    q: "Co mám připravit?",
    a: "Údaje o voze (značka, model, rok, nájezd, ideálně VIN), osvědčení o registraci vozidla a informace o financování, například smlouvu. Přesný seznam doplníme po prvním posouzení.",
  },
  {
    q: "Je ocenění zdarma?",
    a: "Ano. Ocenění je zdarma a nezávazné, prodat nemusíte.",
  },
];

export default function LeasingovaAutaPage() {
  return (
    <ServiceLanding
      path="/vykup-vozidel/leasingova-auta"
      breadcrumb="Auta na leasing a úvěr"
      eyebrow="Výkup financovaných vozů"
      h1="Výkup aut na leasing nebo úvěr"
      intro="Auto ještě splácíte a chcete ho prodat? Vykupujeme i takové vozy. Pošlete základní údaje a ozveme se s individuální nabídkou."
      bullets={[
        "Vykupujeme i auta na leasing nebo úvěr",
        "Ocenění zdarma a nezávazně",
        "Podmínky domluvíme individuálně",
      ]}
      sections={[
        {
          title: "Co si připravit",
          items: [
            "údaje o voze: značka, model, rok výroby, nájezd, nejlépe VIN,",
            "osvědčení o registraci vozidla (malý technický průkaz),",
            "informace o financování, například smlouvu,",
            "servisní historii a klíče od vozu.",
          ],
          paragraphs: ["Přesný seznam doplníme po prvním posouzení vašeho vozu."],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/vykup-vozidel/protiucet", label: "Protiúčet", text: "Vaše auto se započte proti ceně vozu z naší nabídky." },
        { href: "/vykup-vozidel/firemni-vozy", label: "Firemní vozy", text: "Výkup vozů firem a podnikatelů." },
        { href: "/vykup-vozidel/oceneni-vozidla", label: "Ocenění vozidla", text: "Jak získat přesnější ocenění vozu." },
      ]}
    />
  );
}
