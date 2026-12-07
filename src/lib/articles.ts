export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  sections: ArticleSection[];
}

export const articles: Article[] = [
  {
    slug: "vykup-auta-nebo-soukromy-prodej",
    title: "Výkup auta, nebo soukromý prodej? Co se vyplatí",
    description:
      "Srovnání výkupu, protiúčtu a vlastního inzerátu: čas, jistota, cena a starosti. Pomůže vám rozhodnout, jak auto prodat.",
    date: "2026-12-07",
    sections: [
      {
        heading: "Tři způsoby, jak se auta zbavit",
        paragraphs: [
          "Auto můžete prodat sami přes inzerát, nabídnout ho výkupu, nebo ho při koupi jiného vozu započíst formou protiúčtu. Každá cesta má jiné výhody. Liší se rychlostí, jistotou a tím, kolik času a nervů vás to bude stát.",
        ],
      },
      {
        heading: "Soukromý prodej přes inzerát",
        paragraphs: [
          "Můžete získat nejvyšší cenu, ale ne vždy. Musíte připravit fotky a popis, odpovídat zájemcům, domlouvat prohlídky a čelit vyjednávání o ceně. Prodej může trvat týdny i měsíce a výsledek je nejistý.",
        ],
        items: [
          "plus: potenciálně vyšší cena,",
          "minus: čas, prohlídky, vyjednávání, riziko neseriózních zájemců,",
          "minus: nevíte předem, za kolik a kdy auto prodáte.",
        ],
      },
      {
        heading: "Výkup",
        paragraphs: [
          "Pošlete údaje o voze a dostanete konkrétní nabídku. Pokud ji přijmete, vyřeší se smlouva, platba a přepis. Cena bývá obvykle nižší než při úspěšném soukromém prodeji, protože platíte za rychlost a jistotu.",
        ],
        items: [
          "plus: rychlost, jistota, žádné prohlídky se zájemci,",
          "plus: administrativu řeší kupující,",
          "minus: cena bývá obvykle nižší než u soukromého prodeje.",
        ],
      },
      {
        heading: "Protiúčet",
        paragraphs: [
          "Hodí se, když si chcete koupit jiný vůz. Hodnota vašeho auta se započte proti ceně nového a doplácíte rozdíl. Obě transakce se vyřeší najednou.",
        ],
      },
      {
        heading: "Jak se rozhodnout",
        paragraphs: [
          "Máte-li čas a chuť inzerovat, soukromý prodej může vynést víc. Potřebujete-li vyřešit auto rychle a bez starostí, je výkup nebo protiúčet praktičtější. Nezávazné ocenění vám dá konkrétní číslo, podle kterého se rozhodnete.",
        ],
      },
    ],
  },
  {
    slug: "co-ovlivnuje-vykupni-cenu-auta",
    title: "Co ovlivňuje výkupní cenu auta",
    description:
      "Značka, stav, nájezd, servisní historie, výbava i situace na trhu. Přehled faktorů, které rozhodují o ceně při výkupu.",
    date: "2026-12-07",
    sections: [
      {
        heading: "Cena se skládá z mnoha věcí",
        paragraphs: [
          "Neexistuje jedno číslo, které platí pro každý vůz daného typu. Dva stejné modely mohou mít výrazně odlišnou hodnotu podle toho, v jakém jsou stavu a jak se o ně majitel staral.",
        ],
      },
      {
        heading: "Hlavní faktory",
        items: [
          "Značka, model a motorizace: některé kombinace jsou na trhu žádanější.",
          "Rok výroby a nájezd: čím starší vůz a vyšší nájezd, tím obvykle nižší cena.",
          "Technický stav: mechanické závady, stav brzd, pneumatik, podvozku.",
          "Karoserie a interiér: škrábance, koroze, opotřebení čalounění.",
          "Servisní historie: doložené pravidelné servisy zvyšují důvěru.",
          "Původ vozu a počet majitelů: kupující rozlišují vozy z ČR a dovezené.",
          "Výbava: oblíbená výbava hodnotu zvyšuje.",
          "Situace na trhu: poptávka se mění podle sezóny i aktuálních trendů.",
        ],
      },
      {
        heading: "Jak cenu zpřesnit",
        paragraphs: [
          "Připravte VIN, fotky vozu a servisní knížku. Otevřeně uveďte i závady a poškození. Čím přesnější údaje, tím přesnější nabídku dostanete a tím méně překvapení při prohlídce.",
        ],
      },
      {
        heading: "Proč nestačí inzertní ceny",
        paragraphs: [
          "Ceny v inzerátech jsou ceny požadované, ne dosažené. Skutečná prodejní cena bývá po vyjednávání nižší. Porovnávat je ale užitečné: ukážou, jaké vozy se na trhu nabízejí.",
        ],
      },
    ],
  },
  {
    slug: "co-pripravit-k-prodeji-auta",
    title: "Co připravit k prodeji auta: doklady a postup",
    description:
      "Přehled dokladů a kroků, které se hodí při prodeji auta. Seznam se může lišit podle situace, vždy ho s vámi upřesníme.",
    date: "2026-12-07",
    sections: [
      {
        heading: "Doklady, které se obvykle hodí",
        items: [
          "občanský průkaz (u firmy i doklad o oprávnění jednat),",
          "osvědčení o registraci vozidla (malý technický průkaz),",
          "osvědčení o registraci vozidla část II (velký technický průkaz), pokud ho vůz má,",
          "kupní smlouva (obvykle ji připraví kupující),",
          "servisní knížka a doklady o provedených opravách,",
          "protokoly o technické a emisní kontrole,",
          "všechny klíče a dokumentace od vozu.",
        ],
        paragraphs: [
          "Seznam se může lišit, zejména u firemních vozů a vozů na leasing nebo úvěr. Po vašem dotazu vám řekneme, co přesně potřebujete.",
        ],
      },
      {
        heading: "Než auto nabídnete",
        items: [
          "zjistěte VIN a aktuální nájezd,",
          "vyfoťte exteriér, interiér a případné závady,",
          "pište upřímně o stavu: skryté závady se při prohlídce stejně ukážou,",
          "zkontrolujte, zda je vůz doplacený, nebo financovaný.",
        ],
      },
      {
        heading: "Co se děje při předání",
        paragraphs: [
          "Obě strany podepíší smlouvu, proběhne platba a kupující zajistí přepis vozidla. Zrušení povinného ručení a další administrativu je dobré s kupujícím předem projít, ať nic nezapomenete.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
