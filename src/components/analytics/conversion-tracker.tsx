"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export function ConversionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_view", {
      page_path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    const clickHandler = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      const linkText = anchor.textContent?.trim().slice(0, 120) || "unknown";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone: href.replace("tel:", ""),
          link_text: linkText,
          page_path: pathname,
        });
        return;
      }

      if (href.includes("/contact")) {
        trackEvent("contact_cta_click", {
          destination: href,
          link_text: linkText,
          page_path: pathname,
        });
        return;
      }

      if (href.includes("/financing/apply")) {
        trackEvent("financing_apply_cta_click", {
          destination: href,
          link_text: linkText,
          page_path: pathname,
        });
      }
    };

    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  }, [pathname]);

  return null;
}
