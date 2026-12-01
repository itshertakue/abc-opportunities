"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    ezstandalone?: {
      cmd: Array<() => void>;
      enabled?: boolean;
      define?: (...ids: number[]) => void;
      enable?: () => void;
      display?: () => void;
      refresh?: () => void;
      destroyPlaceholders?: (...ids: number[]) => void;
      destroyAll?: () => void;
    };
  }
}

export default function EzoicRouteHandler() {
  const pathname = usePathname();
  const activeIdsRef = useRef<number[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = document.querySelectorAll<HTMLElement>(
      '[id^="ezoic-pub-ad-placeholder-"]'
    );
    const placeholderIds = Array.from(elements)
      .map((el) => Number(el.id.replace("ezoic-pub-ad-placeholder-", "")))
      .filter((id) => Number.isFinite(id) && id > 0);

    if (placeholderIds.length === 0) return;

    window.ezstandalone = window.ezstandalone || { cmd: [] };
    window.ezstandalone.cmd.push(() => {
      try {
        const ez = window.ezstandalone;
        if (!ez) return;

        if (!ez.enabled) {
          ez.define?.(...placeholderIds);
          ez.enable?.();
          ez.display?.();
        } else {
          if (activeIdsRef.current.length > 0) {
            ez.destroyPlaceholders?.(...activeIdsRef.current);
          }
          ez.define?.(...placeholderIds);
          ez.refresh?.();
        }
        activeIdsRef.current = placeholderIds;
      } catch {
        // Ignore if Ezoic script is blocked or still initializing
      }
    });
  }, [pathname]);

  return null;
}
