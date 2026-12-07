import { business } from "@/content/site";
import { isTestName, sendFormEmail } from "@/lib/formEmail";

/**
 * Quote form endpoint. Emails the quote (with photos) to Mike through n8n — see lib/formEmail.ts.
 * If that isn't set up or fails, the form falls back to a pre-filled text message.
 */

const MAX_PHOTOS = 5;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request limit
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort, per-instance rate limit (good enough to stop casual abuse on a small site).
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const field = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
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

  const q = {
    vehicleType: field(fd, "vehicleType", 40),
    year: field(fd, "year", 4),
    make: field(fd, "make", 60),
    model: field(fd, "model", 80),
    notes: field(fd, "notes", 2000),
    contact: field(fd, "contact", 10),
    name: field(fd, "name", 100),
    phone: field(fd, "phone", 40),
    email: field(fd, "email", 200),
    date: field(fd, "date", 20),
    referredBy: field(fd, "referredBy", 60),
    services: (() => {
      try {
        const v = JSON.parse(field(fd, "services", 3000));
        return Array.isArray(v) ? v.map(String).slice(0, 30) : [];
      } catch {
        return [];
      }
    })(),
  };

  if (!q.name || !q.make || (!q.phone && !q.email)) return json({ ok: false, reason: "invalid" }, 400);
  if (q.email && !/^\S+@\S+\.\S+$/.test(q.email)) return json({ ok: false, reason: "invalid" }, 400);

  const files = fd.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_PHOTOS) return json({ ok: false, reason: "too_many_photos" }, 400);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL_BYTES || files.some((f) => !f.type.startsWith("image/"))) return json({ ok: false, reason: "invalid_photos" }, 400);

  const vehicle = [q.year, q.make, q.model].filter(Boolean).join(" ");
  const rows: [string, string][] = [
    ["Name", q.name],
    ["Preferred contact", q.contact],
    ["Phone", q.phone],
    ["Email", q.email],
    ["Vehicle", `${q.vehicleType}${vehicle ? ` — ${vehicle}` : ""}`],
    ["Services", q.services.join(", ") || "Not sure yet"],
    ["Preferred date", q.date],
    ["Referred by", q.referredBy],
    ["Notes", q.notes],
    ["Photos", files.length ? `${files.length} attached` : "None"],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 4px;color:#e3191f">New quote request</h2>
      <p style="margin:0 0 16px;color:#555">From your website — ${esc(business.name)}</p>
      <table cellpadding="8" style="border-collapse:collapse;width:100%">
        ${rows
          .filter(([, v]) => v)
          .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#777;width:140px;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
          .join("")}
      </table>
      ${q.phone ? `<p style="margin-top:20px"><a href="sms:${esc(q.phone.replace(/[^\d+]/g, ""))}" style="background:#e3191f;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">Text ${esc(q.name)} back</a></p>` : ""}
    </div>`;

  const attachments = await Promise.all(
    files.map(async (f, i) => ({ filename: f.name || `photo-${i + 1}.jpg`, mimeType: f.type || "image/jpeg", content: Buffer.from(await f.arrayBuffer()) })),
  );
  const result = await sendFormEmail({
    subject: `Quote: ${vehicle || q.vehicleType} — ${q.name}${q.referredBy ? ` (referred by ${q.referredBy})` : ""}`,
    html,
    text,
    replyTo: q.email,
    test: isTestName(q.name),
    attachments,
  });
  if (result === "not_configured") return json({ ok: false, reason: "not_configured" }); // form shows the text-message fallback
  if (result === "failed") return json({ ok: false, reason: "send_failed" }, 502);
  return json({ ok: true });
}
