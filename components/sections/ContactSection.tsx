"use client";

import { useEffect, useRef, useState, type BaseSyntheticEvent, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, AlertCircle, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RevealWords from "@/components/interactive/RevealWords";
import Magnetic from "@/components/interactive/Magnetic";
import { pulseParticles, usePrefersReducedMotion } from "@/lib/motion-store";
import { cn } from "@/lib/utils";

const MESSAGE_MAX = 2000;

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters").max(80, "Name must be 80 characters or fewer"),
  email:   z.string().min(1, "Email is required").email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(MESSAGE_MAX, "Message must be 2,000 characters or fewer"),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;
type SubmitState = "idle" | "loading" | "success" | "error";

async function sendContactForm(data: FormData): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { message?: string }).message ?? "Your message couldn't be sent. Please try again or email me directly.");
  }
}

const directLinks = [
  { label: "GitHub", handle: "github.com/fatkhan05", href: "https://github.com/fatkhan05" },
  { label: "LinkedIn", handle: "linkedin.com/in/fatkhanakbar", href: "https://linkedin.com/in/fatkhanakbar" },
];

interface FieldProps {
  index: string;
  htmlFor: string;
  label: string;
  error?: string;
  errorId: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Numbered label, underline input and its error, sharing one focus state. */
function Field({ index, htmlFor, label, error, errorId, aside, className, children }: FieldProps) {
  return (
    <div className={cn("contact-field flex flex-col gap-1.5", className)} data-invalid={error ? "true" : undefined}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="contact-label flex items-baseline gap-2.5 text-xs font-medium">
          <span className="font-mono text-[11px] text-[#06B6D4]">{index}</span>
          <span>{label}</span>
          <span className="text-[#06B6D4]" aria-hidden="true">*</span>
        </label>
        {aside}
      </div>
      <div className="relative">
        {children}
        <span className="contact-line" aria-hidden="true" />
      </div>
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-xs text-[#F87171]" role="alert">
          <AlertCircle size={12} aria-hidden="true" className="flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState("");
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  const { register, handleSubmit, reset, setFocus, control, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });
  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;

  useEffect(() => {
    if (submitState === "success") successHeadingRef.current?.focus();
  }, [submitState]);

  const onSubmit = async (data: FormData, event?: BaseSyntheticEvent) => {
    setSubmitState("loading");
    setServerError("");
    // Measured before the form unmounts, so the pulse starts where the button was.
    const form = event?.target as HTMLFormElement | undefined;
    const rect = form?.querySelector('button[type="submit"]')?.getBoundingClientRect();
    try {
      await sendContactForm(data);
      setSubmitState("success");
      reset();
      if (rect) pulseParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    } catch (err) {
      setSubmitState("error");
      setServerError(err instanceof Error ? err.message : "Your message couldn't be sent. Please try again or email me directly.");
    }
  };

  const startOver = () => {
    setSubmitState("idle");
    requestAnimationFrame(() => setFocus("name"));
  };

  const counterColor =
    messageLength > MESSAGE_MAX ? "#F87171" : messageLength > MESSAGE_MAX * 0.9 ? "#FBBF24" : "var(--text-secondary)";

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-x-16 gap-y-12 items-start">
        <ScrollReveal className="lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]" style={{ color: "var(--text-primary)" }}>
              <RevealWords text="Let's Build Something Together" accentWord="Together" />
            </h2>
            <p className="text-[0.9375rem] leading-7 max-w-sm" style={{ color: "var(--text-secondary)" }}>
              Have a project, a job opening, or an idea? Send me a message.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={1} className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <div className="contact-panel rounded-3xl p-6 sm:p-10">
            {submitState === "success" ? (
              <div className="flex flex-col items-start gap-5 py-2" role="status">
                <svg viewBox="0 0 52 52" className="h-14 w-14" aria-hidden="true">
                  <motion.circle
                    cx="26" cy="26" r="24" fill="none" stroke="#06B6D4" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M15 27l7 7 15-16" fill="none" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.45, ease: "easeOut" }}
                  />
                </svg>
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="text-2xl sm:text-3xl font-semibold tracking-tight outline-none"
                  style={{ color: "var(--text-primary)" }}
                >
                  Message Sent
                </h3>
                <p className="text-[0.9375rem] leading-7 max-w-sm" style={{ color: "var(--text-secondary)" }}>
                  Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={startOver}
                  className="hero-outline-btn mt-2 inline-flex min-h-11 items-center px-5 py-2.5 rounded-full text-sm font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-9">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-9">
                  <Field index="01" htmlFor="contact-name" label="Name" error={errors.name?.message} errorId="err-name">
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-required="true"
                      aria-describedby={errors.name ? "err-name" : undefined}
                      aria-invalid={!!errors.name}
                      className="contact-input"
                      {...register("name")}
                    />
                  </Field>

                  <Field index="02" htmlFor="contact-email" label="Email" error={errors.email?.message} errorId="err-email">
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      aria-required="true"
                      aria-describedby={errors.email ? "err-email" : undefined}
                      aria-invalid={!!errors.email}
                      className="contact-input"
                      {...register("email")}
                    />
                  </Field>
                </div>

                <Field
                  index="03"
                  htmlFor="contact-message"
                  label="Message"
                  error={errors.message?.message}
                  errorId="err-msg"
                  aside={
                    <span id="msg-count" className="text-[11px] tabular-nums" style={{ color: counterColor }}>
                      {messageLength.toLocaleString("en-US")} / 2,000
                    </span>
                  }
                >
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell me about your project or idea…"
                    aria-required="true"
                    aria-describedby={errors.message ? "err-msg msg-count" : "msg-count"}
                    aria-invalid={!!errors.message}
                    className="contact-input resize-none"
                    {...register("message")}
                  />
                </Field>

                {/* Honeypot for spam bots: hidden from sighted users, screen readers, and keyboard focus */}
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                {submitState === "error" && serverError && (
                  <div
                    className="flex items-center gap-2 rounded-xl p-3 text-xs"
                    style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)", color: "#F87171" }}
                    role="alert"
                  >
                    <AlertCircle size={14} aria-hidden="true" className="flex-shrink-0" />
                    {serverError}
                  </div>
                )}

                <Magnetic className="self-start" strength={0.2}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-send btn-gradient btn-shine inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 rounded-full text-sm font-semibold disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1020]"
                  >
                    {isSubmitting ? "Sending…" : "Send Message"}
                    <span className="contact-send-icon inline-flex h-9 w-9 items-center justify-center rounded-full" aria-hidden="true">
                      {isSubmitting ? (
                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      ) : (
                        <Send size={15} />
                      )}
                    </span>
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={2} className="lg:col-start-1 lg:row-start-2">
          <div className="flex flex-col gap-4">
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Or reach me directly</p>
            <a
              href="mailto:fatkhan.akbar.work@gmail.com"
              className="contact-direct self-start text-lg sm:text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]"
              style={{ color: "var(--text-primary)" }}
            >
              fatkhan.akbar.work@gmail.com
            </a>
            <ul className="flex flex-col border-t" style={{ borderColor: "var(--border)" }}>
              {directLinks.map((link) => (
                <li key={link.label} className="border-b" style={{ borderColor: "var(--border)" }}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row flex min-h-12 items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{link.label}</span>
                    <span className="flex items-center gap-2 min-w-0" style={{ color: "var(--text-secondary)" }}>
                      <span className="truncate">{link.handle}</span>
                      <ArrowUpRight size={15} aria-hidden="true" className="contact-row-icon flex-shrink-0" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
