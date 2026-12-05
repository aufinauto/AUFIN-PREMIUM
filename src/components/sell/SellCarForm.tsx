"use client";

import { useState, type FormEvent } from "react";
import { Field, Input, CurrencyInput } from "@/components/ui/FormField";
import { submitLead } from "@/lib/submitLead";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export default function SellCarForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [priceValue, setPriceValue] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const form = new FormData(e.currentTarget);
    try {
      await submitLead("sell-car", Object.fromEntries(form.entries()));
      setStatus("success");
      trackEvent("generate_lead", { form_name: "vykup_vozidel" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-stone-200 bg-surface p-10 text-center lg:p-12">
        <p className="font-display text-2xl text-graphite">
          Děkujeme. Váš vůz jsme přijali k posouzení.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-graphite-soft">
          Po prověření údajů se vám ozveme s dalšími informacemi.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-stone-200 bg-surface p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Značka" htmlFor="s-brand" required>
          <Input id="s-brand" name="brand" required />
        </Field>
        <Field label="Model" htmlFor="s-model" required>
          <Input id="s-model" name="model" required />
        </Field>
        <Field label="Rok výroby" htmlFor="s-year" required>
          <Input id="s-year" name="year" type="number" required min={1970} max={2030} />
        </Field>
        <Field label="Nájezd (km)" htmlFor="s-mileage" required>
          <Input id="s-mileage" name="mileage" type="number" required min={0} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Vaše představa o ceně" htmlFor="s-price">
            <CurrencyInput
              id="s-price"
              name="expectedPrice"
              value={priceValue}
              onChange={setPriceValue}
            />
          </Field>
        </div>
        <Field label="Telefon" htmlFor="s-phone" required>
          <Input id="s-phone" name="phone" type="tel" required autoComplete="tel" />
        </Field>
        <Field label="E-mail" htmlFor="s-email" required>
          <Input id="s-email" name="email" type="email" required autoComplete="email" />
        </Field>
      </div>

      {status === "error" && (
        <div className="mt-6 border border-status-reserved/30 bg-status-reserved/5 p-4">
          <p className="font-sans text-sm text-status-reserved">
            Odeslání se nezdařilo. Zkuste to prosím znovu nebo nám zavolejte na{" "}
            <a href="tel:+420704901148" className="underline">
              +420 704 901 148
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-full bg-graphite px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent disabled:opacity-50 sm:py-3.5"
        >
          {status === "submitting" ? "Odesílám…" : "Chci ocenit vůz"}
        </button>
        <p className="text-center font-sans text-xs text-graphite-faint">
          Odesláním formuláře nevzniká žádný závazek k prodeji vozu.
        </p>
      </div>
    </form>
  );
}
