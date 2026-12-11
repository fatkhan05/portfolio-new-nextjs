import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name:    z.string().min(2).max(80),
  email:   z.string().email(),
  message: z.string().min(10).max(2000),
});

const UNAVAILABLE_MESSAGE =
  "The contact form is unavailable right now. Please email me at fatkhan.akbar.work@gmail.com.";
const SEND_FAILED_MESSAGE =
  "Your message couldn't be sent. Please try again or email me directly.";
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

// In-memory store: each server instance keeps its own counts, and they reset on restart.
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (hits.size > 1000) {
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }

  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { message: "You've sent several messages in a short time. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Something went wrong with your request. Please try again." }, { status: 400 });
  }

  // Honeypot: real visitors never see the "website" field, so a value means a bot.
  // Reply with a normal success so the bot has no signal to adapt to.
  const honeypot = (body as { website?: unknown } | null)?.website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the form and try again.", errors: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;

  if (!apiKey || !to) {
    return NextResponse.json({ message: UNAVAILABLE_MESSAGE }, { status: 503 });
  }

  const { name, email, message } = parsed.data;
  const subjectName = name.replace(/[\r\n]+/g, " ").trim();
  const sentAt = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Jakarta",
    dateStyle: "full",
    timeStyle: "long",
  });

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Sent: ${sentAt}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html>
  <body style="font-family: Arial, sans-serif; font-size: 14px; color: #0f172a; line-height: 1.5;">
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Sent:</strong> ${escapeHtml(sentAt)}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
  </body>
</html>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New message from ${subjectName} via fatkhanakbar.my.id`,
      text,
      html,
    });

    if (error) {
      console.error("[contact] Resend rejected the email:", error);
      return NextResponse.json({ message: SEND_FAILED_MESSAGE }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err);
    return NextResponse.json({ message: SEND_FAILED_MESSAGE }, { status: 502 });
  }

  return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
}
