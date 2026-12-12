/**
 * POST /api/contact — serverless delivery for the portfolio contact form.
 *
 * Runs on Vercel (Node runtime). Delivers via the Resend REST API using a
 * server-only secret (`RESEND_API_KEY`) that never ships to the browser.
 *
 * Behaviour:
 *  - 200 { ok: true }            — message delivered (or honeypot tripped)
 *  - 400 { error: 'validation' } — invalid payload
 *  - 405                         — non-POST method
 *  - 503 { error: 'not-configured' } — RESEND_API_KEY not set yet;
 *    the frontend falls back to the visitor's mail app (mailto) in this case
 *  - 502 { error: 'delivery-failed' } — Resend rejected/failed the send
 *
 * Env (Vercel → Project Settings → Environment Variables, Production):
 *  - RESEND_API_KEY      (required) your Resend API key (starts with re_)
 *  - CONTACT_TO_EMAIL    (optional) inbox that receives messages
 *                        (default: chethanlekkala1516@gmail.com — must match
 *                        the email used for the Resend account while using
 *                        the sandbox sender)
 *  - CONTACT_FROM_EMAIL  (optional) sender, e.g. "Portfolio <hello@your-domain>"
 *                        (default: "Portfolio Contact <onboarding@resend.dev>",
 *                        which Resend only allows sending to the account owner)
 */

declare const process: { env: Record<string, string | undefined> };

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  /** Honeypot field name used by the frontend form. */
  company?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TO = 'chethanlekkala1516@gmail.com';
const DEFAULT_FROM = 'Portfolio Contact <onboarding@resend.dev>';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function asRecord(body: unknown): ContactPayload {
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body);
      return typeof parsed === 'object' && parsed !== null ? (parsed as ContactPayload) : {};
    } catch {
      return {};
    }
  }
  return typeof body === 'object' && body !== null ? (body as ContactPayload) : {};
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method-not-allowed' });
    return;
  }

  const payload = asRecord(req.body);

  // Honeypot: silently accept so bots learn nothing.
  if (typeof payload.company === 'string' && payload.company.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < 2 || !EMAIL_RE.test(email) || subject.length < 3 || message.length < 10) {
    res.status(400).json({ error: 'validation' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Not wired up yet — the frontend falls back to mailto, honestly.
    res.status(503).json({ error: 'not-configured' });
    return;
  }

  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_TO;
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  try {
    const upstream = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `${message}\n\n— ${name} (${email})`,
        html:
          `<p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>` +
          `<p style="color:#666">— ${escapeHtml(name)} (${escapeHtml(email)})</p>`,
      }),
    });

    if (!upstream.ok) {
      res.status(502).json({ error: 'delivery-failed' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch {
    res.status(502).json({ error: 'delivery-failed' });
  }
}
