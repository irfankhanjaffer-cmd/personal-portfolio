"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
  AlertCircle,
} from "lucide-react";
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

  const validate = () => {
    if (name.trim().length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      return "Please include a short message (at least 10 characters).";
    }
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
        "Live form delivery isn't connected yet. Please email me directly using the button on the left — I'll respond promptly."
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      let res: Response;
      if (formspreeEndpoint) {
        res = await fetch(formspreeEndpoint, {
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
        });
      } else {
        res = await fetch("https://api.web3forms.com/submit", {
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
      }

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedback("Message sent. Thank you for reaching out — I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Could not send your message right now. Please email ${SITE_CONFIG.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Left direct channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C39]">
            07 / Contact
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA]">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A1AD]">
            Open to AI/ML and Data Science internships, analytics collaborations, and interesting technical conversations.
          </p>

          <ul className="mt-8 space-y-3">
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center justify-between rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#111119] px-4 py-3.5 text-sm text-[#F4F1EA] transition-colors hover:border-[#FF5C39]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#FF5C39]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A3A1AD]" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#111119] px-4 py-3.5 text-sm text-[#F4F1EA] transition-colors hover:border-[#6EE7F9]"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#6EE7F9]" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A3A1AD]" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#111119] px-4 py-3.5 text-sm text-[#F4F1EA] transition-colors hover:border-[#7C5CFF]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#7C5CFF]" aria-hidden="true" />
                  <span>GitHub Repositories</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A3A1AD]" aria-hidden="true" />
              </a>
            </li>
            <li>
              <Link
                href={SITE_CONFIG.resumePageUrl}
                className="flex items-center justify-between rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#111119] px-4 py-3.5 text-sm text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/40"
              >
                <span className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-[#F4F1EA]" aria-hidden="true" />
                  <span>Public Resume (No Phone)</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A3A1AD]" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Right validated form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A1AD]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[rgba(244,241,234,0.12)] bg-[#07070A] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A3A1AD]/50 focus:border-[#FF5C39] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A1AD]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[rgba(244,241,234,0.12)] bg-[#07070A] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A3A1AD]/50 focus:border-[#FF5C39] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A1AD]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the internship, role, or project..."
                className="w-full resize-y rounded-xl border border-[rgba(244,241,234,0.12)] bg-[#07070A] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A3A1AD]/50 focus:border-[#FF5C39] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                  status === "success"
                    ? "border-[rgba(110,231,249,0.3)] bg-[rgba(110,231,249,0.08)] text-[#6EE7F9]"
                    : "border-[rgba(255,92,57,0.35)] bg-[rgba(255,92,57,0.08)] text-[#ffb4a3]"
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

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5C39] px-6 py-3 text-sm font-semibold text-[#07070A] transition-colors hover:bg-[#ff7152] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A1AD]/75">
                Direct reply · No spam
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
