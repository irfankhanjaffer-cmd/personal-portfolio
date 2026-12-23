"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { LineReveal } from "./LineReveal";

type FormState = "idle" | "sending" | "success" | "error" | "unconfigured";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  const validate = () => {
    if (name.trim().length < 2) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return "Please enter a valid email address.";
    if (message.trim().length < 10)
      return "Please include a short message (at least 10 characters).";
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

    if (!formspreeEndpoint && !web3formsKey) {
      setStatus("unconfigured");
      setFeedback(
        `Live form delivery is not configured yet. Please email ${SITE_CONFIG.email} directly.`
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = formspreeEndpoint
        ? await fetch(formspreeEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
            }),
          })
        : await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: web3formsKey,
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              subject: `Portfolio Inquiry from ${name.trim()}`,
            }),
          });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setFeedback("Message sent. Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Unable to send right now. Please email ${SITE_CONFIG.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 md:pb-28 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
            06 / Contact
          </p>
          <LineReveal
            lines={["Let's build something", "intelligent together."]}
            className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F5F6FF]"
          />

          <p className="mt-4 text-base leading-relaxed text-[#A2A7C8]">
            Seeking AI/ML and Data Science internships. Reach out directly or send a message using the form.
          </p>

          <ul className="mt-7 space-y-3">
            {[
              { label: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, ext: false, c: "#00E5FF" },
              { label: "LinkedIn Profile", href: SITE_CONFIG.links.linkedin, ext: true, c: "#9B5CFF" },
              { label: "GitHub Repositories", href: SITE_CONFIG.links.github, ext: true, c: "#10F0A4" },
              { label: "Vmakitec Services", href: SITE_CONFIG.links.vmakitec, ext: true, c: "#FF4D7D" },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.ext ? "_blank" : undefined}
                  rel={link.ext ? "noopener noreferrer" : undefined}
                  className="glass-panel flex min-h-[50px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-[#F5F6FF] transition-colors hover:border-[#00E5FF]/60"
                >
                  <span className="break-all">{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: link.c }} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <Link
                href={SITE_CONFIG.resumePageUrl}
                className="glass-panel flex min-h-[50px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-[#F5F6FF] transition-colors hover:border-[#9B5CFF]/60"
              >
                <span>Public Resume (without phone number)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ai-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A2A7C8]"
                >
                  Name
                </label>
                <input
                  id="ai-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-[48px] w-full rounded-xl border border-[rgba(162,167,200,0.22)] bg-[#060711]/80 px-4 py-3 text-base text-[#F5F6FF] placeholder:text-[#A2A7C8]/50 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ai-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A2A7C8]"
                >
                  Email
                </label>
                <input
                  id="ai-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-h-[48px] w-full rounded-xl border border-[rgba(162,167,200,0.22)] bg-[#060711]/80 px-4 py-3 text-base text-[#F5F6FF] placeholder:text-[#A2A7C8]/50 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="ai-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A2A7C8]"
              >
                Message
              </label>
              <textarea
                id="ai-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the internship, role, or project..."
                className="w-full resize-y rounded-xl border border-[rgba(162,167,200,0.22)] bg-[#060711]/80 px-4 py-3 text-base text-[#F5F6FF] placeholder:text-[#A2A7C8]/50 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                  status === "success"
                    ? "border-[#10F0A4]/40 bg-[#10F0A4]/10 text-[#10F0A4]"
                    : "border-[#FF4D7D]/45 bg-[#FF4D7D]/10 text-[#FFB6C7]"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#060711] shadow-[0_10px_28px_rgba(155,92,255,0.25)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
