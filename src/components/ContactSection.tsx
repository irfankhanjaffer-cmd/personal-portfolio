"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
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
      className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 md:pb-32 md:pt-24 lg:px-12"
    >
      <EditorialRule className="mb-14" />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
            06 / Contact
          </p>
          <LineReveal
            lines={["Let's talk about", "your next data role."]}
            className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#111111]"
          />

          <p className="mt-5 text-base leading-relaxed text-[#66645F]">
            Seeking AI/ML and Data Science internships. Reach out by email, connect on LinkedIn, or send a note below.
          </p>

          <ul className="mt-8 divide-y divide-[rgba(17,17,17,0.14)] border-y border-[rgba(17,17,17,0.14)]">
            {[
              { label: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, ext: false },
              { label: "LinkedIn", href: SITE_CONFIG.links.linkedin, ext: true },
              { label: "GitHub", href: SITE_CONFIG.links.github, ext: true },
              { label: "Vmakitec", href: SITE_CONFIG.links.vmakitec, ext: true },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.ext ? "_blank" : undefined}
                  rel={link.ext ? "noopener noreferrer" : undefined}
                  className="flex min-h-[48px] items-center justify-between gap-3 py-3 text-base text-[#111111] transition-colors hover:text-[#2F4BFF] sm:text-sm"
                >
                  <span className="break-all">{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#66645F]" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <Link
                href={SITE_CONFIG.resumePageUrl}
                className="flex min-h-[48px] items-center justify-between gap-3 py-3 text-base text-[#111111] transition-colors hover:text-[#2F4BFF] sm:text-sm"
              >
                <span>Public Resume (without phone number)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#66645F]" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="ed-name"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]"
              >
                Name
              </label>
              <input
                id="ed-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 min-h-[48px] w-full border-b border-[rgba(17,17,17,0.28)] bg-transparent py-3 text-base text-[#111111] placeholder:text-[#66645F]/60 focus:border-[#2F4BFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ed-email"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]"
              >
                Email
              </label>
              <input
                id="ed-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 min-h-[48px] w-full border-b border-[rgba(17,17,17,0.28)] bg-transparent py-3 text-base text-[#111111] placeholder:text-[#66645F]/60 focus:border-[#2F4BFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ed-message"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]"
              >
                Message
              </label>
              <textarea
                id="ed-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the internship or project..."
                className="mt-2 w-full resize-y border-b border-[rgba(17,17,17,0.28)] bg-transparent py-3 text-base text-[#111111] placeholder:text-[#66645F]/60 focus:border-[#2F4BFF] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 border-l-2 bg-[#ECE9E2] px-4 py-3 text-sm ${
                  status === "success"
                    ? "border-[#2F4BFF] text-[#111111]"
                    : "border-[#111111] text-[#111111]"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F4BFF]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 bg-[#111111] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors duration-200 hover:bg-[#2F4BFF] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
