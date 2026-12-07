"use client";

import { useState, type FormEvent } from "react";
import { Field, Input, CurrencyInput } from "@/components/ui/FormField";
import Honeypot from "@/components/ui/Honeypot";
import { submitLead } from "@/lib/submitLead";
import { trackLead } from "@/lib/analytics";
import { NAP } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

export default function SellCarForm({ id, className = "" }: { id?: string; className?: string }) {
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
      // Primární konverze: až po úspěšném přijetí poptávky serverem.
      trackLead("sell_car", { form_name: "vykup_vozidel", has_vin: Boolean(form.get("vin")) });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id={id} className={`border border-stone-200 bg-surface p-8 text-center lg:p-10 ${className}`}>
        <p className="font-display text-2xl text-graphite">
          Děkujeme. Údaje o voze jsme přijali.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-graphite-soft">
          Po prověření údajů se vám ozveme s dalším postupem. Chcete to urychlit? Zavolejte nám
          na{" "}
          <a href={`tel:${NAP.phone}`} className="underline-reveal text-graphite">
            {NAP.phoneDisplay}
          </a>{" "}
          nebo napište na{" "}
          <a
            href={`https://wa.me/${NAP.phone.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-reveal text-graphite"
          >
            WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      id={id}
      data-lead-form="sell_car"
      onSubmit={handleSubmit}
      className={`relative scroll-mt-24 border border-stone-200 bg-surface p-6 sm:p-8 ${className}`}
    >
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Značka" htmlFor="s-brand" required>
          <Input id="s-brand" name="brand" required autoComplete="off" />
        </Field>
        <Field label="Model" htmlFor="s-model" required>
          <Input id="s-model" name="model" required autoComplete="off" />
        </Field>
        <Field label="Rok výroby" htmlFor="s-year" required>
          <Input id="s-year" name="year" type="number" inputMode="numeric" required min={1970} max={2030} />
        </Field>
        <Field label="Nájezd (km)" htmlFor="s-mileage" required>
          <Input id="s-mileage" name="mileage" type="number" inputMode="numeric" required min={0} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Vaše představa o ceně (nepovinné)" htmlFor="s-price">
            <CurrencyInput id="s-price" name="expectedPrice" value={priceValue} onChange={setPriceValue} />
          </Field>
        </div>
        <Field label="Telefon" htmlFor="s-phone" required>
          <Input
            id="s-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            pattern="[+0-9 ()\-]{9,20}"
            title="Zadejte telefonní číslo, např. +420 777 123 456"
          />
        </Field>
        <Field label="E-mail (nepovinné)" htmlFor="s-email">
          <Input id="s-email" name="email" type="email" autoComplete="email" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="VIN (nepovinné, urychlí ocenění)" htmlFor="s-vin">
            <Input
              id="s-vin"
              name="vin"
              autoComplete="off"
              autoCapitalize="characters"
              maxLength={17}
              pattern="[A-Za-z0-9]{17}"
              title="VIN má 17 znaků (písmena a číslice)"
            />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <div className="mt-5 border border-status-reserved/30 bg-status-reserved/5 p-4">
          <p className="font-sans text-sm text-status-reserved">
            Odeslání se nezdařilo. Zkuste to prosím znovu nebo nám zavolejte na{" "}
            <a href={`tel:${NAP.phone}`} className="underline">
              {NAP.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-full bg-graphite px-8 py-4 font-sans text-sm uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent disabled:opacity-50 sm:py-3.5"
        >
          {status === "submitting" ? "Odesílám…" : "Zjistit výkupní cenu"}
        </button>
        <p className="text-center font-sans text-xs leading-relaxed text-graphite-faint">
          Ocenění je zdarma a nezávazné. Údaje použijeme jen k vyřízení vaší poptávky.
        </p>
      </div>
    </form>
  );
}
