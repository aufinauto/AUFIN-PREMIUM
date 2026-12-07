import type { Metadata } from "next";
import ServiceLanding from "@/components/sell/ServiceLanding";

const title = "Výkup firemních vozidel | Podnikatelé a firmy";
const description =
  "Výkup firemních aut v Praze a po celé ČR. Vykupujeme vozy firem a podnikatelů včetně vozů s odpočtem DPH. Smlouvu a přepis vyřešíme, daňové dopady doporučujeme konzultovat s účetním.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vykup-vozidel/firemni-vozy" },
  openGraph: { title: `${title} | ICONcars`, description },
};

const faqs = [
  {
    q: "Vykupujete auta od firem a OSVČ?",
    a: "Ano. Vozy firem a podnikatelů vykupujeme, včetně aut, u kterých byla uplatněna DPH. Podmínky domluvíme individuálně.",
  },
  {
    q: "Jaké doklady potřebuji jako firma?",
    a: "Typicky osvědčení o registraci vozidla, doklady oprávněné osoby jednat za firmu a informace o tom, zda je vůz doplacený nebo financovaný. U plátců DPH se řeší také správný doklad o prodeji. Přesný seznam upřesníme po prvním posouzení.",
  },
  {
    q: "Jak je to s DPH?",
    a: "Daňový režim závisí na vaší situaci (plátce DPH, způsob pořízení vozu). Proto doporučujeme prodej předem konzultovat s účetním nebo daňovým poradcem. My vám rádi popíšeme, jak na naší straně proběhne smlouva.",
  },
  {
    q: "Máme více vozidel najednou. Co s tím?",
    a: "Napište nám počet a typ vozů. U většího množství posoudíme možnosti individuálně, neslibujeme ale předem podmínky bez znalosti vozů.",
  },
  {
    q: "Vykupujete i firemní auta na leasing?",
    a: "Ano, pokud to podmínky leasingové smlouvy umožňují. Postup popisujeme na stránce o autech na leasing a úvěr.",
  },
];

export default function FiremniVozyPage() {
  return (
    <ServiceLanding
      path="/vykup-vozidel/firemni-vozy"
      breadcrumb="Firemní vozy"
      eyebrow="Výkup pro firmy a podnikatele"
      h1="Výkup firemních vozidel pro firmy a podnikatele"
      intro="Obměňujete vozový park nebo prodáváte služební auto? Připravíme nabídku, srozumitelnou smlouvu a vyřídíme přepis, abyste se mohli věnovat podnikání."
      bullets={[
        "Vykupujeme vozy firem a OSVČ, i vozy s odpočtem DPH",
        "Individuální nabídka bez zbytečných kol e-mailů",
        "Smlouvu a přepis vyřešíme za vás",
      ]}
      formTitle="Pošlete údaje o firemním voze"
      sections={[
        {
          title: "Na co se při prodeji firemního auta připravit",
          items: [
            "Zjistěte, zda je auto plně doplacené, nebo financované leasingem či úvěrem.",
            "U plátců DPH ověřte u účetního, jak se prodej zdaní a jaký doklad vystavit.",
            "Připravte osvědčení o registraci vozidla, servisní historii a klíče.",
            "Rozmyslete, zda chcete prodat za peníze, nebo využít protiúčet při pořízení jiného vozu.",
          ],
        },
        {
          title: "Co od nás můžete čekat",
          paragraphs: [
            "Každý vůz posuzujeme individuálně podle stavu, nájezdu a poptávky na trhu. Cenu neslibujeme předem bez znalosti auta. Pošlete nám základní údaje a ozveme se s konkrétní nabídkou.",
            "Daňové otázky (DPH, vyřazení vozu z majetku) neřešíme jako poradci. Doporučujeme je předem projednat s vaším účetním.",
          ],
        },
        {
          title: "Více vozidel najednou",
          paragraphs: [
            "Pokud obměňujete větší počet vozů, napište nám jejich seznam (značka, model, rok, nájezd). Posoudíme, které můžeme vykoupit, a domluvíme se na postupu.",
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/vykup-vozidel/leasingova-auta", label: "Auta na leasing a úvěr", text: "Prodej vozu, který ještě není doplacený." },
        { href: "/financovani", label: "Financování pro firmy", text: "Orientační splátka a poptávka financování." },
        { href: "/vykup-vozidel/oceneni-vozidla", label: "Ocenění vozidla", text: "Jak funguje naše individuální ocenění." },
      ]}
    />
  );
}
