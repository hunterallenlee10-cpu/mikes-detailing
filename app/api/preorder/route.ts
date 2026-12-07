import { apparel, business } from "@/content/site";
import { money, orderTotals, paypalLink } from "@/lib/preorder";

/**
 * Hoodie preorder endpoint. Checks the order, works out the total (never trusted from the browser),
 * builds the email, and hands it to an n8n workflow that sends it to Mike from Gmail.
 *   PREORDER_WEBHOOK_URL – the n8n webhook URL (Vercel env var; keep it out of the code, it's the only lock on it).
 * Without it, or if n8n fails, the form offers a pre-filled text to Mike instead.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const field = (fd: FormData, k: string, max = 120) => String(fd.get(k) ?? "").trim().slice(0, max);
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  if (!apparel.open) return json({ ok: false, reason: "closed" }, 400);

  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return json({ ok: false, reason: "invalid" }, 400);
  }

  // Bots: honeypot filled or submitted inhumanly fast → pretend success, send nothing.
  if (field(fd, "company") || Number(field(fd, "elapsed")) < 2500) return json({ ok: true });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip, Date.now())) return json({ ok: false, reason: "rate_limited" }, 429);

  const o = {
    firstName: field(fd, "firstName", 60),
    lastName: field(fd, "lastName", 60),
    phone: field(fd, "phone", 40),
    size: field(fd, "size", 10),
    quantity: Number(field(fd, "quantity", 3)),
    ship: field(fd, "ship", 3) === "yes",
    street: field(fd, "street"),
    unit: field(fd, "unit", 60),
    city: field(fd, "city", 80),
    state: field(fd, "state", 2).toUpperCase(),
    zip: field(fd, "zip", 10),
  };

  const okQty = Number.isInteger(o.quantity) && o.quantity >= 1 && o.quantity <= apparel.maxQuantity;
  const okAddress = !o.ship || (o.street && o.city && /^[A-Z]{2}$/.test(o.state) && /^\d{5}(-\d{4})?$/.test(o.zip));
  if (!o.firstName || !o.lastName || o.phone.replace(/\D/g, "").length < 10 || !apparel.sizes.includes(o.size) || !okQty || !okAddress) {
    return json({ ok: false, reason: "invalid" }, 400);
  }

  const hook = process.env.PREORDER_WEBHOOK_URL;
  if (!hook) return json({ ok: false, reason: "not_configured" }); // form shows the text-message fallback

  const t = orderTotals(apparel, o.quantity, o.ship);
  const name = `${o.firstName} ${o.lastName}`;
  const address = o.ship ? `${o.street}${o.unit ? `, ${o.unit}` : ""}\n${o.city}, ${o.state} ${o.zip}` : "";
  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", o.phone],
    ["Item", `${apparel.item.name} (${apparel.item.color})`],
    ["Size", o.size],
    ["Quantity", String(o.quantity)],
    ["Delivery", o.ship ? "Ship it" : "Pick up at the shop"],
    ["Ship to", address],
    ["Hoodies", money(t.subtotal)],
    ["Shipping", o.ship ? money(t.shipping) : ""],
    [`Sales tax (${+(apparel.taxRate * 100).toFixed(3)}%)`, money(t.tax)],
    ["Total due", money(t.total)],
  ];
  const text =
    rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nPayment: the customer was sent to PayPal to pay ${money(t.total)} (${paypalLink(apparel.paypal, t.total)}). Check PayPal for a payment from ${name} before ordering.`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 4px;color:#e3191f">New hoodie preorder — ${esc(money(t.total))}</h2>
      <p style="margin:0 0 16px;color:#555">From your website — ${esc(business.name)}</p>
      <table cellpadding="8" style="border-collapse:collapse;width:100%">
        ${rows
          .filter(([, v]) => v)
          .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#777;width:140px;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap${k === "Total due" ? ";font-weight:bold" : ""}">${esc(v)}</td></tr>`)
          .join("")}
      </table>
      <p style="margin-top:16px;color:#555">They were sent to PayPal to pay <b>${esc(money(t.total))}</b>. Check PayPal for a payment from <b>${esc(name)}</b> before ordering.</p>
      <p style="margin-top:20px"><a href="sms:${esc(o.phone.replace(/[^\d+]/g, ""))}" style="background:#e3191f;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">Text ${esc(o.firstName)}</a></p>
    </div>`;

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        subject: `Hoodie preorder: ${o.quantity} × ${o.size}${o.ship ? " (ship)" : " (pickup)"} — ${name} — ${money(t.total)}`,
        html,
        text,
        // "Test Order" as the last name sends the email to the site builder instead of Mike.
        test: o.lastName.toLowerCase() === "test order",
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error("Preorder webhook error", res.status, await res.text().catch(() => ""));
      return json({ ok: false, reason: "send_failed" }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    console.error("Preorder send failed", e);
    return json({ ok: false, reason: "send_failed" }, 502);
  }
}
