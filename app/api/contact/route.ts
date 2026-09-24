import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name:    z.string().min(2).max(80),
  email:   z.string().email(),
  message: z.string().min(10).max(2000),
});

/**
 * POST /api/contact
 *
 * Integration point: replace the body of this handler with your preferred
 * email service (e.g. Resend, SendGrid, Nodemailer).
 *
 * Store API keys in environment variables — never in client-side code.
 * Example env var: process.env.RESEND_API_KEY
 *
 * Until a real service is configured this endpoint returns 503 with a clear
 * message so the UI can surface a meaningful error to the user.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // ── TODO: plug in your email service here ──────────────────────────────────
  // Example using Resend:
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "Portfolio <onboarding@resend.dev>",
  //     to: "hello@fatkhanakbar.my.id",
  //     subject: `New message from ${parsed.data.name}`,
  //     text: `From: ${parsed.data.email}\n\n${parsed.data.message}`,
  //   });
  // ──────────────────────────────────────────────────────────────────────────

  const emailServiceConfigured = false; // flip to true once service is set up

  if (!emailServiceConfigured) {
    return NextResponse.json(
      {
        message:
          "Email delivery is not yet configured. To enable it, connect an email service in app/api/contact/route.ts.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
}
