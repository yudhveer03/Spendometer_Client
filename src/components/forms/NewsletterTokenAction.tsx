"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { buildApiUrl } from "@/lib/config/env";

interface NewsletterTokenActionProps {
  endpoint: "/api/newsletter/confirm" | "/api/newsletter/unsubscribe";
  promptText: string;
  buttonLabel: string;
  pendingLabel: string;
  missingTokenNotice: string;
  defaultSuccessMessage: string;
  defaultErrorMessage: string;
  buttonTone?: "primary" | "neutral";
}

export function NewsletterTokenAction({
  endpoint,
  promptText,
  buttonLabel,
  pendingLabel,
  missingTokenNotice,
  defaultSuccessMessage,
  defaultErrorMessage,
  buttonTone = "primary",
}: NewsletterTokenActionProps) {
  const searchParams = useSearchParams();
  const token = (searchParams.get("token") || "").trim();

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleConfirm = async () => {
    setStatus("submitting");
    setMessage("");

    const targetUrl = buildApiUrl(endpoint);
    if (!targetUrl) {
      setStatus("error");
      setMessage("Newsletter service is currently unavailable.");
      return;
    }

    try {
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error || defaultErrorMessage);
        return;
      }

      setStatus("success");
      setMessage(data.message || defaultSuccessMessage);
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  if (!token) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {missingTokenNotice}{" "}
          <Link
            href="/contact"
            className="font-semibold text-emerald-700 underline dark:text-emerald-400"
          >
            Contact page
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      {status === "success" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">{promptText}</p>

          {status === "error" ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleConfirm}
            disabled={status === "submitting"}
            className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60 ${
              buttonTone === "primary"
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
            }`}
          >
            {status === "submitting" ? pendingLabel : buttonLabel}
          </button>
        </div>
      )}
    </div>
  );
}
