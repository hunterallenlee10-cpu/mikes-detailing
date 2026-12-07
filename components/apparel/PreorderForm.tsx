"use client";

import { useEffect, useId, useRef, useState } from "react";
import { apparel, business, links } from "@/content/site";
import { money, orderTotals, paypalLink } from "@/lib/preorder";
import { cn } from "@/lib/cn";
import { ArrowIcon, ChatIcon, CheckIcon, PhoneIcon } from "../icons";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "fallback"; reason: string };

const input =
  "mt-1.5 block w-full min-h-12 rounded-xl bg-jet px-4 py-3 text-white ring-1 ring-white/15 placeholder:text-white/35 focus:ring-2 focus:ring-red focus:outline-none";
const chip = (on: boolean) =>
  cn(
    "min-h-12 rounded-2xl px-3 text-base font-extrabold ring-1 transition select-none",
    on ? "bg-red/15 text-white ring-red shadow-[inset_0_0_0_1px_rgb(227_25_31)]" : "bg-white/[0.03] text-chrome ring-white/12 hover:bg-white/[0.07] hover:text-white",
  );
const label = "block text-sm font-bold text-muted";

/** Hoodie preorder: details → email to Mike (/api/preorder) → pay the total with PayPal. */
export function PreorderForm() {
  const id = useId();
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [error, setError] = useState("");
  const [hp, setHp] = useState("");
  const [f, setF] = useState({ firstName: "", lastName: "", phone: "", size: "", quantity: 1, ship: null as boolean | null, street: "", unit: "", city: "", state: "MD", zip: "" });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  const t = orderTotals(apparel, f.quantity, f.ship === true);
  const pay = paypalLink(apparel.paypal, t.total);
  const name = `${f.firstName.trim()} ${f.lastName.trim()}`;
  const address = f.ship ? `${f.street.trim()}${f.unit.trim() ? `, ${f.unit.trim()}` : ""}, ${f.city.trim()}, ${f.state} ${f.zip.trim()}` : "";
  const summary = `Hoodie preorder — ${name}. ${f.quantity} × size ${f.size}. ${f.ship ? `Ship to: ${address}.` : "Pickup at the shop."} Total ${money(t.total)} (incl. tax${f.ship ? " + $15 shipping" : ""}). Paying with PayPal.`;
  const smsHref = `sms:${business.phone.e164}?&body=${encodeURIComponent(`Hey Mike! ${summary}`)}`;
  const track = (event: string, data: Record<string, string | number> = {}) => import("@vercel/analytics").then(({ track: tr }) => tr(event, data));

  const validate = () => {
    if (!f.firstName.trim() || !f.lastName.trim()) return "Add your first and last name.";
    if (f.phone.replace(/\D/g, "").length < 10) return "Add a phone number (10 digits) so Mike can text you.";
    if (!f.size) return "Pick a size.";
    if (f.ship === null) return "Choose shipping or pickup.";
    if (f.ship) {
      if (!f.street.trim() || !f.city.trim()) return "Add your street address and city.";
      if (!/^[A-Za-z]{2}$/.test(f.state)) return "Use the 2-letter state, like MD.";
      if (!/^\d{5}(-\d{4})?$/.test(f.zip.trim())) return "Add a 5-digit ZIP code.";
    }
    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    setError("");
    setStatus({ kind: "sending" });
    const fd = new FormData();
    fd.set("firstName", f.firstName);
    fd.set("lastName", f.lastName);
    fd.set("phone", f.phone);
    fd.set("size", f.size);
    fd.set("quantity", String(f.quantity));
    fd.set("ship", f.ship ? "yes" : "no");
    if (f.ship) {
      fd.set("street", f.street);
      fd.set("unit", f.unit);
      fd.set("city", f.city);
      fd.set("state", f.state);
      fd.set("zip", f.zip);
    }
    fd.set("company", hp); // honeypot
    fd.set("elapsed", String(Date.now() - startedAt.current));
    try {
      const res = await fetch("/api/preorder", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string };
      if (res.ok && data.ok) {
        setStatus({ kind: "sent" });
        track("preorder_submit", { size: f.size, quantity: f.quantity, ship: f.ship ? "yes" : "no" });
      } else {
        setStatus({ kind: "fallback", reason: data.reason ?? "error" });
        track("preorder_fallback", { reason: data.reason ?? "error" });
      }
    } catch {
      setStatus({ kind: "fallback", reason: "network" });
    }
  };

  if (!apparel.open) {
    return (
      <div className="rounded-[2rem] bg-carbon p-8 text-center ring-1 ring-white/10 sm:p-10">
        <h2 className="text-3xl font-black text-white uppercase">Preorders are closed</h2>
        <p className="mx-auto mt-3 max-w-md text-chrome/90">Want one anyway? Text Mike — he may have extras.</p>
        <a href={links.sms} data-track="text" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-red px-6 py-3 font-extrabold text-white hover:bg-[#f0262c]">
          <ChatIcon size={18} /> Text Mike
        </a>
      </div>
    );
  }

  if (status.kind === "sent" || status.kind === "fallback") {
    const sent = status.kind === "sent";
    return (
      <div className="relative overflow-hidden rounded-[2rem] bg-carbon p-8 text-center ring-1 ring-white/10 sm:p-10" role="status">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgb(227_25_31/0.25),transparent_70%)]" />
        <div className="relative">
          <span className={cn("hex-clip mx-auto flex h-16 w-[4.5rem] items-center justify-center", sent ? "bg-igl" : "bg-red")}>
            {sent ? <CheckIcon size={30} className="text-white" /> : <ChatIcon size={28} className="text-white" />}
          </span>
          <h2 className="mt-6 text-3xl font-black text-white uppercase sm:text-4xl">{sent ? "Preorder in. Last step: pay." : "Two taps to finish."}</h2>
          <p className="mx-auto mt-3 max-w-md text-lg text-chrome/90">
            {sent ? (
              <>
                Mike has your order. Pay <b className="text-white">{money(t.total)}</b> with PayPal to lock it in — put <b className="text-white">{name}</b> in the PayPal note.
              </>
            ) : (
              <>Our online form is taking a break. Text your order to Mike (it&apos;s filled in), then pay {money(t.total)} with PayPal.</>
            )}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {!sent && (
              <a href={smsHref} data-track="text" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/5 px-6 py-3 font-extrabold text-white ring-1 ring-white/15 hover:bg-white/10">
                <ChatIcon size={18} /> 1. Text my order
              </a>
            )}
            <a
              href={pay}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("preorder_paypal", { total: t.total })}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red px-6 py-3 font-extrabold text-white hover:bg-[#f0262c]"
            >
              {sent ? "" : "2. "}Pay {money(t.total)} with PayPal <ArrowIcon size={18} />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Questions? <a href={links.tel} data-track="call" className="inline-flex items-center gap-1 font-bold text-white underline hover:text-red-text"><PhoneIcon size={14} /> {business.phone.display}</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative rounded-[2rem] bg-carbon p-6 ring-1 ring-white/10 sm:p-9" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="font-wide text-2xl font-black text-white uppercase">
        Preorder yours
      </h2>
      <p className="mt-1 text-sm text-muted">
        {money(apparel.item.price)} per hoodie + Maryland sales tax. Pay with PayPal after you send this.
      </p>

      {/* honeypot — hidden from humans */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" name="company" value={hp} onChange={(e) => setHp(e.target.value)} />
        </label>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className={label}>
          First name
          <input className={input} autoComplete="given-name" value={f.firstName} onChange={(e) => set("firstName", e.target.value)} maxLength={60} required />
        </label>
        <label className={label}>
          Last name
          <input className={input} autoComplete="family-name" value={f.lastName} onChange={(e) => set("lastName", e.target.value)} maxLength={60} required />
        </label>
        <label className={cn(label, "sm:col-span-2")}>
          Phone number
          <input className={input} type="tel" autoComplete="tel" inputMode="tel" placeholder="(301) 555-0123" value={f.phone} onChange={(e) => set("phone", e.target.value)} maxLength={40} required />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>Size</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {apparel.sizes.map((s) => (
            <button key={s} type="button" aria-pressed={f.size === s} onClick={() => set("size", s)} className={chip(f.size === s)}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <span className={label} id={`${id}-qty`}>
          How many?
        </span>
        <div className="mt-2 inline-flex items-center rounded-2xl bg-white/[0.03] ring-1 ring-white/12" role="group" aria-labelledby={`${id}-qty`}>
          <button type="button" aria-label="One fewer" disabled={f.quantity <= 1} onClick={() => set("quantity", f.quantity - 1)} className="h-12 w-12 text-2xl font-black text-white disabled:text-white/25">
            −
          </button>
          <output aria-live="polite" className="font-wide w-10 text-center text-xl font-black text-white">
            {f.quantity}
          </output>
          <button type="button" aria-label="One more" disabled={f.quantity >= apparel.maxQuantity} onClick={() => set("quantity", f.quantity + 1)} className="h-12 w-12 text-2xl font-black text-white disabled:text-white/25">
            +
          </button>
        </div>
        <p className="mt-1.5 text-xs text-muted">Need different sizes? Send one preorder per size.</p>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>Shipping?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" aria-pressed={f.ship === true} onClick={() => set("ship", true)} className={chip(f.ship === true)}>
            Yes — ship it (+{money(apparel.shipping)})
          </button>
          <button type="button" aria-pressed={f.ship === false} onClick={() => set("ship", false)} className={chip(f.ship === false)}>
            No — I&apos;ll pick up
          </button>
        </div>
        {f.ship !== null && <p className="mt-2 text-sm text-muted">{f.ship ? apparel.shipNote : apparel.pickupNote}</p>}
      </fieldset>

      {f.ship && (
        <fieldset className="mt-5 grid gap-4 rounded-2xl bg-white/[0.02] p-4 ring-1 ring-white/10 sm:grid-cols-6 sm:p-5">
          <legend className="sr-only">Shipping address</legend>
          <label className={cn(label, "sm:col-span-4")}>
            Street address
            <input className={input} autoComplete="shipping address-line1" value={f.street} onChange={(e) => set("street", e.target.value)} maxLength={120} required />
          </label>
          <label className={cn(label, "sm:col-span-2")}>
            Apt / unit <span className="font-normal">(optional)</span>
            <input className={input} autoComplete="shipping address-line2" value={f.unit} onChange={(e) => set("unit", e.target.value)} maxLength={60} />
          </label>
          <label className={cn(label, "sm:col-span-3")}>
            City
            <input className={input} autoComplete="shipping address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} maxLength={80} required />
          </label>
          <label className={cn(label, "sm:col-span-1")}>
            State
            <input className={cn(input, "uppercase")} autoComplete="shipping address-level1" value={f.state} onChange={(e) => set("state", e.target.value.replace(/[^a-z]/gi, "").slice(0, 2).toUpperCase())} maxLength={2} required />
          </label>
          <label className={cn(label, "sm:col-span-2")}>
            ZIP
            <input className={input} autoComplete="shipping postal-code" inputMode="numeric" value={f.zip} onChange={(e) => set("zip", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} required />
          </label>
        </fieldset>
      )}

      <dl className="mt-7 grid grid-cols-[1fr_auto] gap-y-1.5 rounded-2xl bg-jet p-5 text-sm ring-1 ring-white/10">
        <dt className="text-muted">
          {f.quantity} × {apparel.item.name} @ {money(apparel.item.price)}
        </dt>
        <dd className="text-right text-white">{money(t.subtotal)}</dd>
        <dt className="text-muted">Shipping</dt>
        <dd className="text-right text-white">{f.ship ? money(t.shipping) : f.ship === false ? "Pickup — free" : "—"}</dd>
        <dt className="text-muted">Sales tax ({+(apparel.taxRate * 100).toFixed(3)}%)</dt>
        <dd className="text-right text-white">{money(t.tax)}</dd>
        <dt className="mt-2 border-t border-white/10 pt-3 font-extrabold text-white uppercase">Total</dt>
        <dd className="font-wide mt-2 border-t border-white/10 pt-3 text-right text-xl font-black text-white">{money(t.total)}</dd>
      </dl>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red/10 px-4 py-3 text-sm font-bold text-white ring-1 ring-red/40">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-red px-6 py-3 text-lg font-extrabold text-white shadow-[0_10px_30px_-10px_rgb(227_25_31/0.8)] hover:bg-[#f0262c] disabled:opacity-60"
      >
        {status.kind === "sending" ? "Sending…" : <>Preorder &amp; pay {money(t.total)} <ArrowIcon size={20} /></>}
      </button>
      <p className="mt-3 text-center text-xs text-muted">Next screen has your PayPal button with the total filled in.</p>
    </form>
  );
}
