"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  CONSENT_EVENT,
  GA_MEASUREMENT_ID,
  INTERNAL_KEY,
  getConsent,
  type Consent,
} from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

/**
 * Google Analytics 4:
 *  - běží v režimu Consent Mode v2 (bez souhlasu bez cookies, po souhlasu naplno),
 *  - nikdy se neměří administrace (/admin),
 *  - interní návštěvy se označí traffic_type=internal (otevřete web s ?internal=1).
 */
export default function AnalyticsProvider() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;
  const [consent, setConsentState] = useState<Consent>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setConsentState(getConsent()), 0);
    const onChange = () => setConsentState(getConsent());
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  // Interní provoz: ?internal=1 zapne, ?internal=0 vypne (platí v tomto prohlížeči).
  useEffect(() => {
    try {
      const flag = new URLSearchParams(window.location.search).get("internal");
      if (flag === "1") window.localStorage.setItem(INTERNAL_KEY, "1");
      if (flag === "0") window.localStorage.removeItem(INTERNAL_KEY);
    } catch {
      /* ignorovat */
    }
    captureAttribution();
  }, []);

  // Při přechodu do administrace (bez znovunačtení) GA4 vypnout.
  useEffect(() => {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = isAdmin;
  }, [isAdmin]);

  // Po změně souhlasu (bez znovunačtení stránky) předat Googlu aktuální stav.
  useEffect(() => {
    if (consent && typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: consent === "granted" ? "granted" : "denied",
      });
    }
  }, [consent]);

  if (isAdmin) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      {/* Consent Mode v2: bez souhlasu GA4 nepoužívá cookies a posílá jen
          anonymní signály, po souhlasu měří plně. */}
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var stored = 'denied';
try { if (localStorage.getItem('iccars_consent_v1') === 'granted') stored = 'granted'; } catch (e) {}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:stored});
gtag('js', new Date());
var cfg = {};
try { if (localStorage.getItem('${INTERNAL_KEY}') === '1') cfg.traffic_type = 'internal'; } catch (e) {}
gtag('config','${GA_MEASUREMENT_ID}', cfg);`}
      </Script>
    </>
  );
}
