"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Phone / e-mail / WhatsApp links live in many (mostly server) components,
// so track them with one delegated listener instead of per-link handlers.
// Also fires lead_form_start once per form (forms carry data-lead-form="<lead_type>").
// Sekundární signály (kliky na kontakt, začátek formuláře), ne konverze.
function ctaLocation(el: Element): string {
  if (el.closest("[data-sticky-cta]")) return "sticky_mobile";
  const explicit = el.closest("[data-cta]")?.getAttribute("data-cta");
  if (explicit) return explicit;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("[role=dialog]")) return "menu";
  return "content";
}

export default function ContactClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const params = { page_path: window.location.pathname, cta_location: ctaLocation(link) };

      if (href.startsWith("tel:")) trackEvent("click_phone", params);
      else if (href.startsWith("mailto:")) trackEvent("click_email", params);
      else if (href.includes("wa.me/")) trackEvent("click_whatsapp", params);
    }

    const started = new WeakSet<Element>();
    function onFocusIn(e: FocusEvent) {
      const form = (e.target as Element | null)?.closest?.("form[data-lead-form]");
      if (!form || started.has(form)) return;
      started.add(form);
      trackEvent("lead_form_start", {
        lead_type: form.getAttribute("data-lead-form"),
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return null;
}
