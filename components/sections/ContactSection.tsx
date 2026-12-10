"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";
import RevealWords from "@/components/interactive/RevealWords";
import Magnetic from "@/components/interactive/Magnetic";

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters").max(80, "Name must be 80 characters or fewer"),
  email:   z.string().min(1, "Email is required").email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message must be 2,000 characters or fewer"),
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

/* Focus-glow input styling via CSS — applied via className */
const inputCls = cn(
  "w-full rounded-xl px-4 py-3 text-sm outline-none",
  "transition-all duration-300",
  "placeholder:text-[#475569]"
);
const inputStyle: React.CSSProperties = {
  background: "rgba(17,25,43,0.80)",
  border: "1px solid rgba(148,163,184,0.18)",
  color: "var(--text-primary)",
  backdropFilter: "blur(6px)",
};

export default function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitState("loading");
    setServerError("");
    try {
      await sendContactForm(data);
      setSubmitState("success");
      reset();
    } catch (err) {
      setSubmitState("error");
      setServerError(err instanceof Error ? err.message : "Your message couldn't be sent. Please try again or email me directly.");
    }
  };

  // JS-driven focus glow — applied on focus/blur events
  const applyFocusGlow = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.style.borderColor = "rgba(6,182,212,0.60)";
    el.style.boxShadow   = "0 0 0 3px rgba(6,182,212,0.12)";
  };
  const removeFocusGlow = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.style.borderColor = "rgba(148,163,184,0.18)";
    el.style.boxShadow   = "none";
  };

  /** Merge register()'s onBlur with our visual reset so there's no duplicate prop. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function withGlow(fieldProps: Record<string, any>) {
    const origBlur = fieldProps.onBlur as
      | React.FocusEventHandler<HTMLInputElement & HTMLTextAreaElement>
      | undefined;
    return {
      ...fieldProps,
      onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        applyFocusGlow(e.currentTarget),
      onBlur: (e: React.FocusEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        removeFocusGlow(e.currentTarget);
        origBlur?.(e);
      },
    };
  }

  return (
    <section id="contact" className="relative py-28 px-4 overflow-hidden">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #06B6D4 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col gap-12">
        {/* Heading */}
        <ScrollReveal>
          <div className="text-center flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
              <RevealWords text="Let's Build Something Together" accentWord="Together" />
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Have a project, a job opening, or an idea? Send me a message.
            </p>
          </div>
        </ScrollReveal>

        {/* Form card */}
        <ScrollReveal delay={1}>
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{
              background: "rgba(14,20,36,0.70)",
              border: "1px solid rgba(6,182,212,0.18)",
              boxShadow: "0 0 40px rgba(6,182,212,0.07)",
              backdropFilter: "blur(12px)",
            }}
          >
            {submitState === "success" ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CheckCircle size={48} style={{ color: "#06B6D4" }} aria-hidden="true" />
                <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Message Sent</h3>
                <p className="text-sm max-w-xs" style={{ color: "var(--text-secondary)" }}>
                  Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitState("idle")}
                  className="mt-2 text-sm underline underline-offset-2 transition-colors hover:text-[#06B6D4] focus-visible:outline-none"
                  style={{ color: "var(--text-muted)" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      Name <span style={{ color: "#06B6D4" }} aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-required="true"
                      aria-describedby={errors.name ? "err-name" : undefined}
                      aria-invalid={!!errors.name}
                      className={cn(inputCls, errors.name && "ring-1 ring-red-500")}
                      style={inputStyle}
                      {...withGlow(register("name"))}
                    />
                    {errors.name && <p id="err-name" className="text-xs" style={{ color: "#F87171" }} role="alert">{errors.name.message}</p>}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      Email <span style={{ color: "#06B6D4" }} aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      aria-required="true"
                      aria-describedby={errors.email ? "err-email" : undefined}
                      aria-invalid={!!errors.email}
                      className={cn(inputCls, errors.email && "ring-1 ring-red-500")}
                      style={inputStyle}
                      {...withGlow(register("email"))}
                    />
                    {errors.email && <p id="err-email" className="text-xs" style={{ color: "#F87171" }} role="alert">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    Message <span style={{ color: "#06B6D4" }} aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your project or idea…"
                    aria-required="true"
                    aria-describedby={errors.message ? "err-msg" : undefined}
                    aria-invalid={!!errors.message}
                    className={cn(inputCls, "resize-none", errors.message && "ring-1 ring-red-500")}
                    style={inputStyle}
                    {...withGlow(register("message"))}
                  />
                  {errors.message && <p id="err-msg" className="text-xs" style={{ color: "#F87171" }} role="alert">{errors.message.message}</p>}
                </div>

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

                {/* Server error */}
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

                {/* Submit */}
                <Magnetic className="self-start" strength={0.2}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gradient btn-shine inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={15} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
                </Magnetic>
              </form>
            )}
          </div>
        </ScrollReveal>

        {/* Social */}
        <ScrollReveal delay={2}>
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Or reach me directly</p>
            <SocialLinks links={socialLinks} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
