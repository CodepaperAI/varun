import { realtor } from "@/lib/site-data";
import { buildHomeValueEmail, buildMailto, homeValueSchema } from "@/lib/lead";

const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; reset: number }>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "anonymous";
  return ip;
}

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  const key = clientKey(request);

  if (rateLimited(key)) {
    return Response.json(
      { ok: false, message: "Too many requests. Please try again in a moment." },
      { status: 429 },
    );
  }

  let payload;

  try {
    payload = homeValueSchema.parse(await request.json());
  } catch (error) {
    console.error("[home-value] validation failed", error);
    return Response.json(
      { ok: false, message: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  if (payload.website && payload.website.length > 0) {
    console.warn("[home-value] honeypot tripped", { ip: key });
    return Response.json({ ok: true, message: "Thank you. Varun will be in touch within one business day." });
  }

  const mailto = buildMailto(payload, realtor.email);
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return Response.json({
      ok: true,
      mailto,
      message: "Request prepared. Open a prefilled email to send it directly.",
    });
  }

  try {
    const { subject, body } = buildHomeValueEmail(payload);
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL || `Varun Kalia <onboarding@resend.dev>`,
        to: [process.env.LEADS_TO_EMAIL || realtor.email],
        reply_to: payload.email,
        subject,
        text: body,
      }),
    });

    if (!response.ok) {
      console.error("[home-value] resend non-ok", response.status, await response.text().catch(() => ""));
      return Response.json(
        {
          ok: true,
          mailto,
          message: "Email delivery could not be confirmed. Open a prepared email fallback.",
        },
        { status: 202 },
      );
    }

    return Response.json({
      ok: true,
      message: "Request sent. Varun will follow up within one business day.",
    });
  } catch (error) {
    console.error("[home-value] resend threw", error);
    return Response.json(
      {
        ok: true,
        mailto,
        message: "Email delivery failed. Open a prepared email fallback.",
      },
      { status: 202 },
    );
  }
}
