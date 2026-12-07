/**
 * Sends a website form email to Mike through the n8n workflow "Mike's Detailing — Website Form Emails"
 * (webhook → Gmail). Used by the quote form and the hoodie preorder form.
 *
 *   FORM_EMAIL_WEBHOOK_URL – the n8n webhook URL (Vercel env var). Keep it out of the code: the repo is public
 *   and the secret URL is the only lock on it. Without it, routes answer "not_configured" and the forms offer
 *   a pre-filled text to Mike instead.
 *
 * `test: true` makes n8n send to the site builder instead of Mike (used when the customer's name ends in "Test Order").
 */

export type FormEmail = {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  test?: boolean;
  attachments?: { filename: string; mimeType: string; content: Buffer }[];
};

export type SendResult = "sent" | "not_configured" | "failed";

/** "Jane Test Order" / "Test Order" → true. Lets the live forms be tested without emailing Mike. */
export const isTestName = (name: string) => /test order$/i.test(name.trim());

export async function sendFormEmail(email: FormEmail): Promise<SendResult> {
  const hook = process.env.FORM_EMAIL_WEBHOOK_URL;
  if (!hook) return "not_configured";
  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        subject: email.subject,
        html: email.html,
        text: email.text,
        replyTo: email.replyTo || "",
        test: email.test === true,
        attachments: (email.attachments ?? []).map((a) => ({ filename: a.filename, mimeType: a.mimeType, content: a.content.toString("base64") })),
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) {
      console.error("Form email webhook error", res.status, await res.text().catch(() => ""));
      return "failed";
    }
    return "sent";
  } catch (e) {
    console.error("Form email webhook failed", e);
    return "failed";
  }
}
