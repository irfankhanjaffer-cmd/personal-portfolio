"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

type FormState = "idle" | "sending" | "success" | "error" | "unconfigured";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  const clearStatus = () => {
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validate = () => {
    if (name.trim().length < 2) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return "Please enter a valid email address.";
    if (message.trim().length < 2) return "Please enter a message.";
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus("error");
      setFeedback(err);
      return;
    }
    setStatus("sending");
    setFeedback("");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    try {
      const res = formspreeEndpoint
        ? await fetch(formspreeEndpoint, {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        })
        : web3formsKey
          ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: web3formsKey,
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              subject: `Portfolio Inquiry from ${name.trim()}`,
            }),
          })
          : await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.email}`, {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              _subject: `New Portfolio Inquiry from ${name.trim()}`,
              _template: "table",
              _captcha: "false",
            }),
          });

      const data = await res.json().catch(() => null);
      const isFormSubmitFalse =
        data && (data.success === false || data.success === "false");

      if (!res.ok || isFormSubmitFalse) {
        const msg =
          typeof data?.message === "string" ? data.message : "Failed to send";
        if (msg.toLowerCase().includes("activat")) {
          setStatus("error");
          setFeedback(
            `One-time activation needed: open ${SITE_CONFIG.email} and click "Activate Form" in the email from FormSubmit, then resend.`
          );
          return;
        }
        throw new Error(msg);
      }

      setStatus("success");
      setFeedback("Message sent! Thank you for reaching out — I'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      const isTimeout = err instanceof Error && err.name === "AbortError";
      setFeedback(
        isTimeout
          ? `Request timed out. Your browser may be blocking FormSubmit (e.g., Brave Shields). Use the email link on the left to send directly to ${SITE_CONFIG.email}.`
          : `Could not send automatically. Please tap the email link on the left to send directly to ${SITE_CONFIG.email}.`
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-6 pt-8 sm:px-8 sm:pb-12 sm:pt-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B5BDB]">
            Contact
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
            Let&apos;s connect.
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Available for AI/ML &amp; Data Science internships.
          </p>

          <ul className="mt-6 space-y-2.5">
            {[
              { label: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, ext: false },
              { label: "LinkedIn", href: SITE_CONFIG.links.linkedin, ext: true },
              { label: "GitHub", href: SITE_CONFIG.links.github, ext: true },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.ext ? "_blank" : undefined}
                  rel={link.ext ? "noopener noreferrer" : undefined}
                  className="glass-panel flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#3B5BDB]"
                >
                  <span className="break-all">{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3B5BDB]" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <Link
                href={SITE_CONFIG.resumePageUrl}
                className="glass-panel flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F766E]"
              >
                <span>Public Resume (no phone)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-3xl p-4 sm:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="lt-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#475569]">
                  Name
                </label>
                <input
                  id="lt-name" name="name" type="text" autoComplete="name" required
                  value={name} onChange={(e) => { setName(e.target.value); clearStatus(); }}
                  placeholder="Your name"
                  className="min-h-[46px] w-full rounded-xl border border-[rgba(15,23,42,0.12)] bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#3B5BDB] focus:outline-none focus:ring-2 focus:ring-[#3B5BDB]/15 focus-visible:outline-none"
                />
              </div>
              <div>
                <label htmlFor="lt-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#475569]">
                  Email
                </label>
                <input
                  id="lt-email" name="email" type="email" inputMode="email" autoComplete="email" required
                  value={email} onChange={(e) => { setEmail(e.target.value); clearStatus(); }}
                  placeholder="you@company.com"
                  className="min-h-[46px] w-full rounded-xl border border-[rgba(15,23,42,0.12)] bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#3B5BDB] focus:outline-none focus:ring-2 focus:ring-[#3B5BDB]/15 focus-visible:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="lt-message" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#475569]">
                Message
              </label>
              <textarea
                id="lt-message" name="message" rows={4} required
                value={message} onChange={(e) => { setMessage(e.target.value); clearStatus(); }}
                placeholder="Role or internship details..."
                className="min-h-[112px] w-full resize-none rounded-xl border border-[rgba(15,23,42,0.12)] bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#3B5BDB] focus:outline-none focus:ring-2 focus:ring-[#3B5BDB]/15 focus-visible:outline-none sm:resize-y"
              />
            </div>

            {feedback && (
              <div
                role="status" aria-live="polite"
                className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${status === "success"
                  ? "border-[#0F766E]/30 bg-[#CCFBF1]/60 text-[#0F766E]"
                  : "border-[#3B5BDB]/30 bg-[#E0E7FF]/50 text-[#1E3A8A]"
                  }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#3B5BDB] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0F172A] disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
