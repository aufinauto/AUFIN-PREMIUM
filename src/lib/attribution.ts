// První kontakt návštěvníka (vstupní stránka, odkud přišel, UTM). Uloží se jen do
// sessionStorage a odešle se pouze společně s poptávkou, kterou návštěvník sám
// odešle, aby bylo vidět, který zdroj poptávku přivedl. Žádné osobní údaje.

const KEY = "iccars_attr";

export interface Attribution {
  landing?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

function clean(v: string | null | undefined, max = 80): string | undefined {
  const s = (v ?? "").trim().slice(0, max);
  return s || undefined;
}

export function captureAttribution() {
  try {
    if (window.sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    let referrer: string | undefined;
    if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== window.location.hostname.replace(/^www\./, "")) referrer = host;
    }
    const attr: Attribution = {
      landing: clean(window.location.pathname),
      referrer: clean(referrer),
      utm_source: clean(q.get("utm_source")),
      utm_medium: clean(q.get("utm_medium")),
      utm_campaign: clean(q.get("utm_campaign")),
    };
    window.sessionStorage.setItem(KEY, JSON.stringify(attr));
  } catch {
    /* ignorovat */
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}
