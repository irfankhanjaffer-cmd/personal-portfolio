"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";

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
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pb-28 sm:pt-20">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
          Contact
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
          Get in touch
        </h2>
        <p className="mt-2 max-w-lg text-sm text-[#8E8E93]">
          Open to AI/ML and Data Science internships. Reach out directly or send a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {[
            { label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, ext: false },
            { label: "LinkedIn", value: "linkedin.com/in/irfan-khan-2b620a2b2", href: SITE_CONFIG.links.linkedin, ext: true },
            { label: "GitHub", value: "github.com/irfankhanjaffer-cmd", href: SITE_CONFIG.links.github, ext: true },
            { label: "Company", value: "vmakitec.tech", href: SITE_CONFIG.links.vmakitec, ext: true },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.ext ? "_blank" : undefined}
              rel={item.ext ? "noopener noreferrer" : undefined}
              className="bento-surface flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-5 py-3.5"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E8E93]">
                  {item.label}
                </p>
                <p className="mt-0.5 break-all text-sm text-[#F5F5F7]">
                  {item.value}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
            </a>
          ))}

          <Link
            href={SITE_CONFIG.resumePageUrl}
            className="bento-surface flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-5 py-3.5"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E8E93]">
                Resume
              </p>
              <p className="mt-0.5 text-sm text-[#F5F5F7]">
                Public copy (without phone number)
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <SpotlightCard className="h-full rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ln-name"
                    className="mb-1.5 block text-xs font-medium text-[#C7C7CC]"
                  >
                    Name
                  </label>
                  <input
                    id="ln-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base text-[#F5F5F7] placeholder:text-[#8E8E93]/60 focus:border-[#2F6BFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ln-email"
                    className="mb-1.5 block text-xs font-medium text-[#C7C7CC]"
                  >
                    Email
                  </label>
                  <input
                    id="ln-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base text-[#F5F5F7] placeholder:text-[#8E8E93]/60 focus:border-[#2F6BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ln-message"
                  className="mb-1.5 block text-xs font-medium text-[#C7C7CC]"
                >
                  Message
                </label>
                <textarea
                  id="ln-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the internship or project..."
                  className="w-full resize-y rounded-xl border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base text-[#F5F5F7] placeholder:text-[#8E8E93]/60 focus:border-[#2F6BFF] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
                    status === "success"
                      ? "border-[#2F6BFF]/40 bg-[#2F6BFF]/10 text-[#C7D7FF]"
                      : "border-white/[0.16] bg-white/[0.04] text-[#F5F5F7]"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6BFF]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-[#0B0B0D] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
