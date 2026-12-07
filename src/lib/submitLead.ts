import { getAttribution } from "@/lib/attribution";

export async function submitLead(type: string, data: Record<string, unknown>) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type,
      ...data,
      // Odkud poptávka přišla (stránka, zdroj, UTM). Bez osobních údajů.
      page: window.location.pathname,
      attribution: getAttribution(),
    }),
  });
  if (!res.ok) throw new Error("submit_failed");
  return res.json();
}
