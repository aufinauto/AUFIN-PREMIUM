# ICONcars: strategie růstu (výkup a financování)

Stav k 7. 12. 2026. Navazuje na audit z 7. 12. 2026 (GA4 + Search Console).
Legenda: **[F]** ověřený fakt z dat nebo z veřejných zdrojů · **[H]** hypotéza · **[O]** odhad.

---

## 1. Kde jsme

- **[F]** Search Console (3 měsíce): 424 zobrazení, 75 prokliků. Skoro všechno jsou dotazy na značku. Na „výkup aut Praha" jsme zobrazeni ~4× na pozicích 16–91.
- **[F]** GA4 (90 dní): 151 uživatelů, 3 uživatelé s `generate_lead`. Klíčové události nebyly nastavené. V datech jsou i naše návštěvy administrace.
- **[H]** Hlavní brzdy: málo stránek na konkrétní hledání, nízká autorita domény (málo odkazů, málo recenzí), nejasné odlišení značky („iconic cars").
- **[F]** GA4 běží v Consent Mode v2: bez souhlasu bez cookies a s omezenými údaji (část návštěv bude vidět jen přibližně), po souhlasu naplno. Čísla v GA4 proto nebudou přesná. Proto se jako skutečný počet poptávek berou zprávy v Telegramu (evidence v databázi se rozhodlo nezavádět), ne GA4.

## 2. Rešerše konkurence

Rešerše je z veřejných zdrojů (články, přehledy, webové vyhledávání). Weby konkurentů jsem neprocházel stránku po stránce, proto jde o orientační obraz. **CarSaler a Renocar jsem nestihl prozkoumat.**

| Hráč | Co dělá dobře | Co z toho plyne pro ICONcars |
|---|---|---|
| **AAA AUTO** (CZ/SK) | online formulář (5–10 min), ozve se odborník (podle PR do 24 h), mobilní výkup u zákazníka, v jednom jde i koupě náhradního auta | ukazuje, co zákazníci čekají: rychlý kontakt a pohodlí. Konkurovat velikostí nelze, konkurovat osobním přístupem ano |
| **AUTO ESA** | vlastní stránka výkupu, transparentní proces, veřejně uvádí, že většina aut neprojde posouzením | podobná transparentnost buduje důvěru. Použijeme ji v poradně a na stránce výkupu |
| **KH Automotive** (Praha 1) | sportovní vozy, protiúčet (zápočet vozu + doplatek) | nejbližší konkurent v niche. Zvýraznit protiúčet a konkrétní specializaci |
| **wirkaufendeinauto.de** (DE) | online ocenění → závazná nabídka e-mailem → předání ~30 min. Recenze ale uvádějí rozdíl mezi online odhadem a nabídkou na místě | **[F]** automatický online odhad může zklamat. Naše „individuální ocenění bez falešného odhadu" je odlišení, ne slabina |
| **Motorway / Carwow** (UK) | aukce mezi prověřenými obchodníky, cena se může po prohlídce upravit, poplatky se liší | důležité je otevřeně popsat, co se stane, když se stav liší od popisu (přidáno do FAQ) |

**Mezery na trhu (příležitosti pro menší firmu) [H]:**
1. Osobní, předvídatelné jednání s konkrétním člověkem. Velcí hráči jsou call centra a platformy.
2. Srozumitelnost: co přesně se stane po odeslání formuláře, jak se stanoví cena, co když se po prohlídce liší.
3. Výkup nejen „drahých aut". Konkurence často cílí buď na všechno, nebo na luxus. Naše kombinace je prémiový přístup a běžná kvalitní auta.
4. Protiúčet a výkup v jedné službě.

## 3. Pozicování

Prémiový je **přístup**: komunikace, prezentace, profesionalita. Neříkáme „vykupujeme jen drahá auta". Web teď říká: specializujeme se na prémiové a sportovní vozy, ale zajímají nás i běžné kvalitní ojeté vozy (Škoda, VW, CUPRA a další).

## 4. Mapa klíčových slov

**Objemy hledanosti nemám.** Mapa pracuje s obchodním záměrem. Před dalším psaním obsahu ji ověřte v Marketing Mineru, Collabimu nebo Keyword Planneru. Každé skupině dotazů patří jedna hlavní stránka.

| Skupina dotazů | Cílová stránka | Stav |
|---|---|---|
| výkup aut Praha, výkup vozidel, výkup automobilů, rychlý výkup, výkup za hotové, prodat auto Praha | `/vykup-vozidel` | hotovo |
| ocenění auta zdarma, kolik stojí moje auto, výkupní cena | `/vykup-vozidel/oceneni-vozidla` | hotovo |
| výkup auta na leasing / úvěr | `/vykup-vozidel/leasingova-auta` | hotovo (krátká) |
| protiúčet, výměna auta | `/vykup-vozidel/protiucet` | hotovo |
| výkup firemních aut, s DPH | `/vykup-vozidel/firemni-vozy` | hotovo |
| výkup auta vs. inzerát, co ovlivňuje cenu, doklady | `/poradna/*` | 3 články |
| výkup BMW / Audi / Mercedes / Porsche | zatím nevytvářet | až budou reference a konkrétní vykoupená auta |
| financování ojetého auta, úvěr na auto, splátky | `/financovani` | upraveno |
| financování bez akontace, pro OSVČ, firmy | zatím nevytvářet | až bude ověřen právní rámec (viz 5) |

## 5. Financování: právní rámec (vyžaduje vaši pozornost)

- **[F]** Podle vašeho sdělení financování nenabízíte samostatně a nemáte oprávnění. Zprostředkování probíhá přes partnera.
- **[F]** V ČR zprostředkování spotřebitelských úvěrů (zákon č. 257/2016 Sb. o spotřebitelském úvěru) a leasingu upravuje licencování a dohled ČNB. Nejsem právník, konkrétní situaci posuďte s právníkem nebo s partnerem.
- **Doporučený bezpečný model webu:** ICONcars financování neposkytuje ani nezprostředkovává, poptávku pouze předává oprávněnému partnerovi, a **zákazník se o partnerovi dozví před odesláním údajů** (název, IČO, případně registrace). Text na webu už takto píše, chybí jméno partnera.
- Dokud není jasné, kdo jaké oprávnění má a jak to smíte komunikovat, nevytvářejte stránky „financování bez akontace", „bez registru" ani slibující schválení.
- Doplnit: jméno partnera, jeho registraci a zda a jak se uvádí provize.

## 6. Google Ads: pilotní kampaň (nespuštěno, čeká na schválení)

CPC neodhaduji. Pilot slouží právě k tomu, aby se zjistilo.

**Struktura:** 1) Značka (iconcars, icon cars) je levná a chrání před konkurencí. 2) Obecný výkup: „výkup aut Praha", „prodat auto Praha". 3) Specializace: výkup na leasing, firemní vozy, protiúčet. Samostatné sestavy, cíl Praha + Středočeský kraj (rozšířit podle výsledků), landing podle záměru.

**Vylučující klíčová slova (start):** autovrak, šrot, výkup vraků, zdarma auto, práce, bazar prodej. Doplňovat podle hledaných výrazů.

**Rozpočtové scénáře (vyberte vy):**

| Scénář | Měsíční rozpočet | Cíl |
|---|---|---|
| Konzervativní | 5 000 – 8 000 Kč | ověřit, zda vůbec přichází relevantní poptávky |
| Střední | 15 000 – 20 000 Kč | změřit cenu za poptávku a podíl relevantních |
| Ambiciózní | 30 000 Kč a více | škálovat, pokud pilot vychází |

**Strop ceny za poptávku (vzorec):** maximální cena za poptávku = průměrný zisk z jednoho výkupu × podíl poptávek, které skončí obchodem. Například při zisku 15 000 Kč a 1 z 10 poptávek vychází strop 1 500 Kč. Čísla ve vzorci jsou ilustrační, doplňte skutečná (zisk z výkupů a počty poptávek z Telegramu).

**Podmínky spuštění:** funkční měření poptávek (hotovo), stabilní landing (hotovo), váš souhlas s rozpočtem. Placené kampaně nespouštím bez vašeho schválení.

**Další kanály:** Sklik (Seznam, silný v CZ), Firemní profil Google, Firmy.cz, spolupráce s autoservisy (doporučení), doporučovací bonus, krátká videa z předávání vozů (Instagram, YouTube).

## 7. Lokální SEO a důvěra (ruční kroky)

1. **Google Business Profile:** kategorie „Výkup automobilů" a „Prodejce ojetých vozidel", název „ICONcars" (shodný všude), adresa a telefon shodné s webem, odkaz na `/vykup-vozidel`, služby (výkup, protiúčet, financování předání), fotky, příspěvky. Showroom je partnerský (SilverCars), proto uvádějte skutečné místo působení a oddělte ho od adresy sídla s.r.o.
2. **Firmy.cz, Mapy.com, Zlaté stránky:** stejné NAP údaje.
3. **Recenze:** po každém obchodě požádat o recenzi (Google, Firmy.cz). Bez skutečných recenzí na web žádné hodnocení nedávat.
4. **Zpětné odkazy:** profily na portálech, kde prodáváte (Sauto, TipCars), odkaz na web. Tipcars už posílá návštěvy.
5. **Identita:** vždy „ICONcars (Dejvetech s.r.o.)", stejný popis ve všech profilech.

## 8. Viditelnost v AI vyhledávání

Žádné triky. Konkrétní, faktické, citovatelné odpovědi (FAQ a poradna), konzistentní údaje o firmě, strukturovaná data odpovídající obsahu (už jsou: AutoDealer, Service, FAQPage, Vehicle, Article), skutečné případové studie, jakmile budou. **[F]** Z ChatGPT už dnes chodí první návštěvy (11 za 90 dní).

## 9. KPI a scénáře (všechno [O], při revizi přepsat podle dat)

Nový výchozí stav: po 4 týdnech od nasazení měření (cookie souhlas, filtr administrace, klíčové události). Porovnávat vždy stejně dlouhá období.

Sledovat: nebrandové prokliky a zobrazení výkupních dotazů (GSC), počet poptávek podle typu a zdroje (administrace), podíl relevantních poptávek, počet realizovaných výkupů, výsledek obchodu v Kč, cena za poptávku a za realizovaný výkup (kampaně).

| Scénář | +3 měsíce | +6 měsíců | Předpoklad |
|---|---|---|---|
| Konzervativní | poptávky na výkup se nezvýší, ale roste nebrandová viditelnost | 2–3× organické prokliky | obsah roste, málo odkazů |
| Střední | první poptávky z nebrandových dotazů | 3–5× organické prokliky | + recenze, GBP, odkazy |
| Ambiciózní | pravidelné nebrandové poptávky | 5× a více | + pilotní reklama a doplňování obsahu o reálné reference |

Z dat 424 zobrazení / 75 prokliků za 3 měsíce nelze seriózně slíbit konkrétní růst. Čísla slouží k plánování, ne jako závazek.

## 10. Co zbývá

- Ruční kroky v GA4 a Search Console (viz předchozí zpráva).
- Doplnit reference, fotky vykoupených aut a případové studie. Bez nich žádné nepíšeme.
- Údaje o partnerovi pro financování a související právní kontrola.
- Ověřit klíčová slova nástrojem s objemy hledanosti.
- Rozhodnout o rozpočtu pilotní kampaně.
