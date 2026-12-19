"use client";

import { useEffect, useRef } from "react";
import { publicEnv } from "@/lib/config/env";

export type AdSlotFormat = "horizontal" | "rectangle" | "in-article";

interface AdSlotProps {
  /** Logical identifier (or AdSense numeric ad-slot ID once configured). */
  slotId: string;
  format?: AdSlotFormat;
  className?: string;
  label?: string;
}

const FORMAT_DIMENSIONS: Record<AdSlotFormat, { minHeightClass: string; adFormat: string }> = {
  horizontal: {
    minHeightClass: "min-h-[100px] sm:min-h-[112px]",
    adFormat: "horizontal",
  },
  rectangle: {
    minHeightClass: "min-h-[250px]",
    adFormat: "rectangle",
  },
  "in-article": {
    minHeightClass: "min-h-[120px] sm:min-h-[140px]",
    adFormat: "fluid",
  },
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Layout-shift-safe Google AdSense slot.
 * Reserves fixed vertical space before ad scripts load so Core Web Vitals (CLS) remain stable.
 * Returns null when NEXT_PUBLIC_ADSENSE_CLIENT_ID is unset.
 */
export function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
  label = "Advertisement",
}: AdSlotProps) {
  const adsenseClientId = publicEnv.adsenseClientId;
  const pushedRef = useRef(false);
  const { minHeightClass, adFormat } = FORMAT_DIMENSIONS[format];

  useEffect(() => {
    if (!adsenseClientId || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ignore ad-blocker or pre-init errors without crashing UI.
    }
  }, [adsenseClientId]);

  if (!adsenseClientId) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className={`my-6 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
    >
      <p className="mb-1.5 text-center text-[11px] font-medium tracking-wider text-slate-400 uppercase dark:text-slate-500">
        {label}
      </p>
      <div className={`flex w-full items-center justify-center ${minHeightClass}`}>
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={adsenseClientId}
          data-ad-slot={slotId}
          data-ad-format={adFormat}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
