export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-CSWTMY06GP";

export const CONSENT_KEY = "iccars_consent_v1";
export const INTERNAL_KEY = "iccars_internal";
export const CONSENT_EVENT = "iccars:consent";
export const CONSENT_OPEN_EVENT = "iccars:open-consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export type Consent = "granted" | "denied" | null;

/** Typy poptávek. Hodnota jde do GA4 jako parametr lead_type. */
export type LeadType = "sell_car" | "finance" | "contact" | "interest";

export function getConsent(): Consent {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* úložiště nemusí být dostupné (soukromé okno) */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/**
 * Odešle událost do GA4. GA4 běží v Consent Mode v2 (viz AnalyticsProvider):
 * bez souhlasu se posílají jen anonymní signály bez cookies.
 * Do parametrů NIKDY nedávat telefon, e-mail, VIN ani jiné osobní údaje.
 */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

/**
 * Primární konverze. Volat pouze po úspěšném přijetí poptávky serverem.
 * Dvojí odeslání stejné poptávky v jednom načtení stránky se zahodí.
 */
const sentLeads = new Set<string>();
export function trackLead(leadType: LeadType, params?: Record<string, unknown>) {
  const key = `${leadType}:${params?.car ?? ""}`;
  if (sentLeads.has(key)) return;
  sentLeads.add(key);
  trackEvent("generate_lead", {
    lead_type: leadType,
    page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
    ...params,
  });
}
