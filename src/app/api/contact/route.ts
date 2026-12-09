import { Resend } from "resend";
import { contactServerSchema } from "@/lib/validation/contact";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { site } from "@/content/site";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = contactServerSchema.safeParse(json);

  if (!parsed.success) {
    return Response.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const { name, email, message, website, startedAt } = parsed.data;

  // Honeypot: pretend success so bots do not learn.
  if (website) {
    return Response.json({ ok: true });
  }

  // Time trap: real people do not submit in under 1.5 seconds.
  if (startedAt && Date.now() - startedAt < 1500) {
    return Response.json(
      { error: "Please take a moment and try again." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const limit = rateLimit(ip, { limit: 5, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) {
    return Response.json(
      { error: "Too many messages — please try again in an hour." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact:dev] Email not sent (RESEND_API_KEY missing)", {
        name,
        email,
        message,
      });
      return Response.json({ ok: true, dev: true });
    }

    return Response.json(
      { error: "Email is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const safeName = name.replace(/[\r\n]/g, " ");
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  const to = process.env.CONTACT_EMAIL ?? site.email;

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Portfolio inquiry — ${safeName}`,
    text: `${name} <${email}>\n\n${message}`,
    html: `
      <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #0b0f17;">
        <p style="margin: 0 0 16px;"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
        <div style="white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `,
  });

  if (error) {
    console.error("[contact] Resend error", error);
    return Response.json(
      { error: "Could not send the message. Please try email instead." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
