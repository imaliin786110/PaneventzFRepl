import { useEffect, useState, type FormEvent } from "react";
import { Phone, Mail, MessageCircle, Check } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/site";
import { eventServices, findService } from "@/lib/archive";
import { WhatsAppGlyph } from "@/components/layout/FloatingWhatsApp";
import StageLights from "@/components/site/StageLights";

type Fields = { name: string; phone: string; email: string; eventType: string; date: string; guests: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", eventType: "", date: "", guests: "", message: "" };
const EVENT_TYPES = [...eventServices.map((s) => s.title), "Something else"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your name so we know who to call.";
  if (!/^[+\d][\d\s-]{7,}$/.test(f.phone.trim())) e.phone = "Enter a phone number with at least 8 digits.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter an email address like name@company.com.";
  if (!f.eventType) e.eventType = "Choose the kind of event.";
  if (f.message.trim().length < 10) e.message = "Tell us a little about the event (at least 10 characters).";
  return e;
}

/** Enquiry form (posts to /api/contact) beside direct phone, email and WhatsApp lines. */
export default function ContactSection({ heading = true }: { heading?: boolean }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "handoff">("idle");

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service") ?? undefined;
    const s = findService(slug);
    if (s) setFields((f) => ({ ...f, eventType: s.title }));
  }, []);

  const set = (k: keyof Fields) => (v: string) => {
    setFields((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setState("sending");
    const extra = [fields.date && `Preferred date: ${fields.date}`, fields.guests && `Guests: ${fields.guests}`].filter(Boolean).join("\n");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          phone: fields.phone.trim(),
          eventType: fields.eventType,
          message: extra ? `${fields.message.trim()}\n\n${extra}` : fields.message.trim(),
        }),
      });
      // the static live host answers with HTML; only a JSON reply means the enquiry was stored
      const stored = r.ok && (r.headers.get("content-type") ?? "").includes("application/json");
      setState(stored ? "sent" : "handoff");
    } catch {
      setState("handoff");
    }
  };

  const waText = [
    "Hi Pan Eventz, I'd like to plan an event.",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Email: ${fields.email}`,
    fields.eventType && `Event: ${fields.eventType}`,
    fields.date && `Date: ${fields.date}`,
    fields.guests && `Guests: ${fields.guests}`,
    fields.message && `Details: ${fields.message}`,
  ]
    .filter(Boolean)
    .join("\n");
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Event enquiry: ${fields.eventType || "new event"}`)}&body=${encodeURIComponent(waText)}`;


  const label = "text-sm font-medium text-spot/90";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-sm text-[#F07A8C]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    id: `f-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    className: "field",
  });

  return (
    <section id="enquire" aria-labelledby={heading ? "contact-title" : undefined} className="glow glow-left relative overflow-hidden bg-stage py-24 sm:py-32">
      <StageLights rig="wash" gels={["magenta", "amber", "violet"]} intensity={0.6} />
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {heading && (
            <>
              <p className="cue">Start a production</p>
              <h2 id="contact-title" className="t-1 mt-5 text-spot">
                Tell us the date. We'll handle the rest.
              </h2>
            </>
          )}
          <p className="t-lede mt-6 text-spot/70">
            Share a few details and Imran Mirza's team will call you back, usually the same working day.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="tel:+919821337523" className="btn-primary is-live">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call now
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn wa-glass">
              <WhatsAppGlyph className="h-5 w-5" /> WhatsApp {CONTACT.whatsappLabel}
            </a>
          </div>

          <ul className="mt-10 space-y-5">
            {CONTACT.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="group flex items-center gap-4">
                  <span className="glass-icon h-11 w-11 text-tungsten">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-bold text-spot group-hover:text-tungsten">{p.label}</span>
                </a>
              </li>
            ))}
            <li className="flex flex-wrap gap-2 pl-[60px]">
              <a href={`https://wa.me/${CONTACT.second.whatsapp}`} target="_blank" rel="noopener noreferrer" className="chip px-3 py-1.5 text-xs">
                <WhatsAppGlyph className="h-3.5 w-3.5 text-[#3ddc74]" /> WhatsApp {CONTACT.second.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-4">
                <span className="glass-icon h-11 w-11 text-tungsten">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-lg text-spot group-hover:text-tungsten">{CONTACT.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          {state === "handoff" ? (
            <div role="status" className="glass-panel rounded-[22px] p-8 sm:p-12">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1FAF52] text-white">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-4xl font-bold text-spot">One tap to send.</h3>
              <p className="mt-3 text-spot/75">
                Your details are ready. Send them on WhatsApp to {CONTACT.whatsappLabel} and the team will reply there, or email them if you prefer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp
                </a>
                <a href={mailto} className="btn-ghost">
                  <Mail className="h-4 w-4" aria-hidden="true" /> Send by email
                </a>
                <button onClick={() => setState("idle")} className="btn-ghost">
                  Edit details
                </button>
              </div>
            </div>
          ) : state === "sent" ? (
            <div role="status" className="glass-panel rounded-[22px] p-8 sm:p-12">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#F8E6A8] to-[#C99B2F] text-ink">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-4xl font-bold text-spot">Enquiry sent.</h3>
              <p className="mt-3 text-spot/75">
                Thank you, {fields.name.split(" ")[0]}. We'll call you on {fields.phone}. If the date is close, message us on WhatsApp and we'll pick it up straight away.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setFields(EMPTY);
                    setState("idle");
                  }}
                  className="btn-ghost"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-[22px] p-6 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="f-name" className={label}>
                    Your name
                  </label>
                  <input {...aria("name")} autoComplete="name" value={fields.name} onChange={(e) => set("name")(e.target.value)} />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="f-phone" className={label}>
                    Phone
                  </label>
                  <input {...aria("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={fields.phone} onChange={(e) => set("phone")(e.target.value)} />
                  {err("phone")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-email" className={label}>
                    Email
                  </label>
                  <input {...aria("email")} type="email" autoComplete="email" value={fields.email} onChange={(e) => set("email")(e.target.value)} />
                  {err("email")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-eventType" className={label}>
                    Kind of event
                  </label>
                  <select {...aria("eventType")} value={fields.eventType} onChange={(e) => set("eventType")(e.target.value)}>
                    <option value="">Choose one</option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {err("eventType")}
                </div>
                <div>
                  <label htmlFor="f-date" className={label}>
                    Date <span className="text-haze">(if you have one)</span>
                  </label>
                  <input {...aria("date")} type="date" value={fields.date} onChange={(e) => set("date")(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="f-guests" className={label}>
                    Guests <span className="text-haze">(approx.)</span>
                  </label>
                  <input {...aria("guests")} inputMode="numeric" placeholder="e.g. 500" value={fields.guests} onChange={(e) => set("guests")(e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-message" className={label}>
                    About the event
                  </label>
                  <textarea
                    {...aria("message")}
                    rows={5}
                    placeholder="City, venue, the feel you want, anything we should know."
                    value={fields.message}
                    onChange={(e) => set("message")(e.target.value)}
                  />
                  {err("message")}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-haze">We only use these details to reply to you.</p>
                <button type="submit" disabled={state === "sending"} className="btn-primary is-live min-w-[200px] disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
