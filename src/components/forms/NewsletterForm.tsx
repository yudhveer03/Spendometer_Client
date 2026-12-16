"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { buildApiUrl } from "@/lib/config/env";

export function NewsletterForm() {
  const emailId = useId();
  const honeypotId = useId();

  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetCount, setTurnstileResetCount] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const resetTurnstile = () => {
    setTurnstileToken("");
    setTurnstileResetCount((count) => count + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const endpoint = buildApiUrl("/api/newsletter");
    if (!endpoint) {
      setStatus("error");
      setFeedback("Newsletter service is currently unavailable.");
      resetTurnstile();
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, turnstileToken }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe right now.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Check your inbox for a confirmation link.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    } finally {
      resetTurnstile();
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Get New Indian Finance &amp; Auto Guides
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Double opt-in updates and practical guides. Unsubscribe anytime (see{" "}
            <Link href="/privacy-policy" className="underline hover:text-emerald-600">
              Privacy Policy
            </Link>
            ).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2" noValidate>
          <div className="flex gap-2">
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <input
              id={emailId}
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="shrink-0 cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {status === "submitting" ? "Joining..." : "Subscribe"}
            </button>
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor={honeypotId}>Leave blank</label>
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

          {feedback ? (
            <p
              role={status === "error" ? "alert" : "status"}
              className={`text-xs font-medium ${
                status === "error"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {feedback}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
