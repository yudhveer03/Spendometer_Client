"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { buildApiUrl } from "@/lib/config/env";

export function ContactForm() {
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();
  const honeypotId = useId();

  const formTokenRef = useRef<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetCount, setTurnstileResetCount] = useState(0);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const fetchFormToken = useCallback(async (): Promise<string> => {
    const tokenEndpoint = buildApiUrl("/api/contact/token");
    if (!tokenEndpoint) return "";

    try {
      const res = await fetch(tokenEndpoint, { cache: "no-store" });
      if (!res.ok) return "";
      const data = (await res.json()) as { ok?: boolean; formToken?: string };
      if (data.ok && data.formToken) {
        formTokenRef.current = data.formToken;
        return data.formToken;
      }
    } catch {
      // Handled gracefully at submit time.
    }
    return "";
  }, []);

  useEffect(() => {
    void fetchFormToken();
  }, [fetchFormToken]);

  const resetTurnstile = () => {
    setTurnstileToken("");
    setTurnstileResetCount((count) => count + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const submitEndpoint = buildApiUrl("/api/contact");
    if (!submitEndpoint) {
      setStatus("error");
      setFeedback("Contact service is currently unavailable. Please use direct email.");
      resetTurnstile();
      return;
    }

    try {
      const formToken = formTokenRef.current || (await fetchFormToken());
      if (!formToken) {
        setStatus("error");
        setFeedback("Unable to initialize security verification. Please refresh and try again.");
        return;
      }

      const response = await fetch(submitEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
          formToken,
          turnstileToken,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send your message. Please verify your entries.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you. Your message has been received.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      formTokenRef.current = "";
      void fetchFormToken();
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please try again.");
    } finally {
      resetTurnstile();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      noValidate
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Send Us a Message</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor={nameId}
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Your Name
          </label>
          <input
            id={nameId}
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={emailId}
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Email Address
          </label>
          <input
            id={emailId}
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={subjectId}
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Subject
        </label>
        <input
          id={subjectId}
          type="text"
          required
          maxLength={150}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Calculator suggestion or feedback"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={messageId}
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Message
        </label>
        <textarea
          id={messageId}
          required
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details of your question or feedback..."
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </div>

      {/* Honeypot field: hidden from human users, catches naive bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={honeypotId}>Leave this field blank</label>
        <input
          id={honeypotId}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <TurnstileField onToken={setTurnstileToken} resetTrigger={turnstileResetCount} />

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
