"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { analyticsConfig, trackEvent } from "@/lib/analytics";

const gtmId = analyticsConfig.gtmId;
const gaMeasurementId = analyticsConfig.gaMeasurementId;
const useGtm = Boolean(gtmId);
const useGa = !useGtm && Boolean(gaMeasurementId);

function injectGtm() {
  if (document.querySelector('script[data-analytics="gtm"]')) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  script.dataset.analytics = "gtm";
  document.head.appendChild(script);
}

function injectGa() {
  if (document.querySelector('script[data-analytics="ga4"]')) {
    return;
  }

  const external = document.createElement("script");
  external.async = true;
  external.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
  external.dataset.analytics = "ga4";
  document.head.appendChild(external);

  const inline = document.createElement("script");
  inline.dataset.analytics = "ga4-config";
  inline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(gaMeasurementId)}, { send_page_view: false });`;
  document.head.appendChild(inline);
}

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (useGtm) {
      injectGtm();
    } else if (useGa) {
      injectGa();
    }
  }, []);

  useEffect(() => {
    if (!useGa) {
      return;
    }

    window.gtag?.("event", "page_view", {
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      const trackElement = target instanceof Element ? target.closest("[data-track-event]") : null;
      if (!(trackElement instanceof HTMLElement)) {
        return;
      }

      const name = trackElement.getAttribute("data-track-event");
      if (!name) {
        return;
      }

      trackEvent(name, {
        label: trackElement.getAttribute("data-track-label") ?? undefined,
        href: trackElement instanceof HTMLAnchorElement ? trackElement.href : undefined,
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
