"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdUnit({
  ezoicId,
  slot = "",
  format = "auto",
  className = "",
}: {
  ezoicId?: number;
  slot?: string;
  format?: "auto" | "fluid" | "rectangle";
  className?: string;
}) {
  useEffect(() => {
    if (!slot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded yet or blocked
    }
  }, [slot]);

  if (!ezoicId && !slot) {
    return null;
  }

  return (
    <div className={`my-6 overflow-hidden text-center ${className}`}>
      {ezoicId ? (
        <div id={`ezoic-pub-ad-placeholder-${ezoicId}`} />
      ) : null}
      {slot ? (
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={SITE_CONFIG.adsenseClient}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      ) : null}
    </div>
  );
}
