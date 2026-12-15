"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { ServiceItem } from "@/types";

const BUDGET_OPTIONS = [
  "Under $1,500 / ₹1.2L",
  "$1,500 – $3,500 / ₹1.2L – ₹3L",
  "$3,500 – $7,500 / ₹3L – ₹6L",
  "$7,500 – $15,000 / ₹6L – ₹12L",
  "Enterprise ($15,000+ / ₹12L+)",
  "Monthly Retainer",
];

const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-[#252525]/12 bg-[#FAF9F6] px-4 py-3 text-sm text-[#252525] placeholder-[#77746F]/70 transition-colors focus:border-[#B69A70] focus:bg-white focus:outline-none";

export function ContactForm({
  services,
  whatsappNumber,
  initialService = "",
  initialBudget = "",
}: {
  services: ServiceItem[];
  whatsappNumber: string;
  initialService?: string;
  initialBudget?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceRequested, setServiceRequested] = useState(
    initialService || services[0]?.title || "AI & Business Automation"
  );
  const [budget, setBudget] = useState(initialBudget || BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");

  // Spam protection fields
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt, setFormStartedAt] = useState<number>(() => Date.now());
  const [challengeNums, setChallengeNums] = useState<[number, number]>([4, 3]);
  const [humanAnswer, setHumanAnswer] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const a = Math.floor(Math.random() * 6) + 2;
      const b = Math.floor(Math.random() * 6) + 2;
      setChallengeNums([a, b]);
      setFormStartedAt(Date.now());
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const expectedSum = useMemo(
    () => challengeNums[0] + challengeNums[1],
    [challengeNums]
  );

  const validateClient = (): string | null => {
    if (fullName.trim().length < 2) return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (phone.trim().length < 6 || !/^[+\d\s().-]+$/.test(phone.trim())) {
      return "Please enter a valid phone or WhatsApp number.";
    }
    if (!serviceRequested) return "Please select a service.";
    if (!budget) return "Please select an estimated project budget.";
    if (message.trim().length < 10) {
      return "Please provide at least 10 characters describing your project.";
    }
    const parsedAnswer = Number.parseInt(humanAnswer.trim(), 10);
    if (Number.isNaN(parsedAnswer) || parsedAnswer !== expectedSum) {
      return `Please answer the verification check (${challengeNums[0]} + ${challengeNums[1]}).`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const clientError = validateClient();
    if (clientError) {
      setErrorMsg(clientError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          company_name: companyName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service_requested: serviceRequested,
          budget,
          message: message.trim(),
          website_url: honeypot,
          form_started_at: formStartedAt,
          human_answer: Number.parseInt(humanAnswer.trim(), 10),
          human_expected: expectedSum,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setErrorMsg(
          payload.error || "Unable to submit enquiry. Please try again."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Thank you! Your project enquiry has been stored successfully."
      );
      setFullName("");
      setCompanyName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setHumanAnswer("");
      const nextA = Math.floor(Math.random() * 6) + 2;
      const nextB = Math.floor(Math.random() * 6) + 2;
      setChallengeNums([nextA, nextB]);
      setFormStartedAt(Date.now());
    } catch {
      setErrorMsg(
        "Network error occurred. Please check your connection or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Mairaa Technologies, I'm ${
      fullName || "interested in a project"
    } regarding ${serviceRequested} (Budget: ${budget}). ${
      message ? `Details: ${message}` : ""
    }`
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="editorial-surface flex h-full flex-col justify-between rounded-3xl p-6 sm:p-9 space-y-6"
    >
      <div className="space-y-1.5 border-b border-[#252525]/8 pb-5">
        <h3 className="font-display text-2xl font-semibold text-[#252525]">
          Tell Us About Your Project
        </h3>
        <p className="text-sm text-[#5D5A55]">
          Complete the brief below and our solutions team will respond within 1
          business day.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div className="space-y-2">
            <p>{errorMsg}</p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Send this enquiry directly via WhatsApp instead →
            </a>
          </div>
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p>{successMsg}</p>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave this field empty</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Full Name *
          </label>
          <input
            id="full_name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Aarav Mehta"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="company_name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Company Name
          </label>
          <input
            id="company_name"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Atelier Commerce Pvt Ltd"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@company.com"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="service_requested"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Select Service *
          </label>
          <select
            id="service_requested"
            value={serviceRequested}
            onChange={(e) => setServiceRequested(e.target.value)}
            className={INPUT_CLASS}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Full Digital Transformation">
              Full Digital Transformation
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
          >
            Project Budget *
          </label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={INPUT_CLASS}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            {initialBudget && !BUDGET_OPTIONS.includes(initialBudget) && (
              <option value={initialBudget}>{initialBudget}</option>
            )}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#5D5A55]"
        >
          Project Description *
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your business goals, key features needed, target timeline, or current systems..."
          className={INPUT_CLASS}
        />
      </div>

      {/* Human Verification */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#252525]/10 bg-[#F1EEE8]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-xs text-[#5D5A55]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#8F744C]" />
          <span>
            Verification Check: What is{" "}
            <strong className="text-[#252525]">
              {challengeNums[0]} + {challengeNums[1]}
            </strong>
            ?
          </span>
        </div>
        <input
          type="number"
          inputMode="numeric"
          required
          value={humanAnswer}
          onChange={(e) => setHumanAnswer(e.target.value)}
          placeholder="Answer"
          aria-label="Spam verification sum"
          className="w-28 rounded-xl border border-[#252525]/15 bg-white px-3 py-2 text-sm text-[#252525] focus:border-[#B69A70] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#252525] px-8 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-[0_14px_28px_-14px_rgba(37,37,37,0.45)] transition-all hover:bg-[#141414] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-[#B69A70]" />
              Submit Project Enquiry
            </>
          )}
        </button>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#252525]/15 bg-[#FAF9F6] px-5 py-3 text-xs font-semibold text-[#252525] transition-colors hover:border-[#B69A70] hover:bg-[#F1EEE8]"
        >
          <MessageCircle className="h-4 w-4 text-emerald-700" />
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
