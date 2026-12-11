import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Calculator, Check } from "lucide-react";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";
import { whatsappLink } from "@/lib/site";

type EventPreset = {
  id: string;
  label: string;
  baseInr: number;
  note: string;
};

const PRESETS: EventPreset[] = [
  { id: "sound-system-rental-mumbai", label: "Sound + Mic & Mixer", baseInr: 15000, note: "Starts ₹15,000 + transportation" },
  { id: "corporate-event-management-mumbai", label: "Corporate / Conference", baseInr: 95000, note: "Stage, AV, lighting & show ops" },
  { id: "luxury-wedding-planner-mumbai", label: "Wedding / Sangeet", baseInr: 175000, note: "Decor, sangeet stage & hospitality" },
  { id: "live-concert-production-mumbai", label: "Concert / Fest / Sports", baseInr: 150000, note: "Line-array, truss & crowd ops" },
  { id: "brand-launch-agency-mumbai", label: "Brand Launch / Awards", baseInr: 120000, note: "Reveal stage, CRI lighting & press bay" },
];

const GUEST_TIERS = [
  { id: "small", label: "Up to 100 guests", multiplier: 1 },
  { id: "medium", label: "100 – 300 guests", multiplier: 1.35 },
  { id: "large", label: "300 – 800 guests", multiplier: 1.85 },
  { id: "mega", label: "800+ guests", multiplier: 2.6 },
] as const;

const ADDONS = [
  { id: "led", label: "P2.6 / P3.9 LED Wall", price: 35000 },
  { id: "lights", label: "Intelligent Stage Lighting", price: 22000 },
  { id: "stage", label: "Custom Stage & Trussing", price: 30000 },
  { id: "dj", label: "Pro DJ + Subwoofers", price: 18000 },
  { id: "stream", label: "Multi-Cam Live Stream", price: 25000 },
] as const;

function formatInr(n: number) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

/** Interactive Mumbai Event & AV Quote Estimator — pre-fills WhatsApp with exact specs. */
export default function MumbaiQuoteEstimator({ defaultSlug }: { defaultSlug?: string }) {
  const initialPreset = PRESETS.find((p) => p.id === defaultSlug)?.id ?? PRESETS[0].id;
  const [presetId, setPresetId] = useState(initialPreset);
  const [tierId, setTierId] = useState<string>("small");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(
    defaultSlug === "led-wall-rental-mumbai"
      ? ["led"]
      : defaultSlug === "event-lighting-rental-mumbai"
        ? ["lights"]
        : defaultSlug === "stage-setup-fabrication-mumbai"
          ? ["stage"]
          : []
  );

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const tier = GUEST_TIERS.find((t) => t.id === tierId) ?? GUEST_TIERS[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const { low, high, addonNames } = useMemo(() => {
    const addonTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const baseScaled = Math.round((preset.baseInr * tier.multiplier + addonTotal) / 1000) * 1000;
    const names = ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label);
    return {
      low: baseScaled,
      high: Math.round((baseScaled * 1.25) / 1000) * 1000,
      addonNames: names,
    };
  }, [preset, tier, selectedAddons]);

  const waMessage = `Hi Pan Eventz Mumbai, I used the Quote Estimator:\n• Service: ${preset.label}\n• Scale: ${tier.label}\n• Add-ons: ${addonNames.length ? addonNames.join(", ") : "Standard setup"}\n• Est. Budget: ${formatInr(low)} – ${formatInr(high)} (+ transportation)\nPlease share an exact quote.`;

  return (
    <section className="border-t border-spot/10 bg-ink py-14 sm:py-20" aria-label="Mumbai Instant Quote Estimator">
      <div className="wrap">
        <div className="rounded-[24px] border border-tungsten/25 bg-spot/[0.03] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-tungsten">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-widest">Free Lead Magnet · Instant Estimate</span>
          </div>
          <h2 className="t-2 mt-3 text-spot">Mumbai Event &amp; AV Budget Estimator</h2>
          <p className="mt-2 max-w-2xl text-[0.96rem] text-haze">
            Select your event format, guest count, and technical add-ons to get an instant ballpark estimate and send specs straight to our Mumbai desk.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-haze">1. Event or Rental Format</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresetId(p.id)}
                      aria-pressed={presetId === p.id}
                      className={`chip min-h-[44px] px-4 py-2 text-sm ${presetId === p.id ? "chip-on" : ""}`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-haze">2. Expected Guest / Crowd Size</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {GUEST_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      aria-pressed={tierId === t.id}
                      className={`chip min-h-[44px] px-4 py-2 text-sm ${tierId === t.id ? "chip-on" : ""}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-haze">3. Technical Add-Ons (Optional)</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {ADDONS.map((a) => {
                    const active = selectedAddons.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAddon(a.id)}
                        aria-pressed={active}
                        className={`chip inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-sm ${active ? "chip-on" : ""}`}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{a.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[18px] border border-spot/15 bg-ink/80 p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-haze">Estimated Mumbai Range</p>
                <p className="mt-3 font-display text-3xl font-extrabold text-tungsten sm:text-4xl">
                  {formatInr(low)} – {formatInr(high)}
                </p>
                <p className="mt-1.5 text-xs text-haze">+ transportation (as per Mumbai venue distance) · {preset.note}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn wa-glass justify-center"
                >
                  <WhatsAppGlyph className="h-5 w-5" /> Get Exact Quote on WhatsApp
                </a>
                <Link href={`/contact?service=${presetId}`} className="btn-ghost justify-center">
                  Request Formal Proposal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
