"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import {
  CONSENT_STORAGE_KEY,
  getUtmParamsFromUrl,
  pushDataLayer,
  setAudienceFlag,
} from "@/lib/tracking";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

function loadGtmScript(gtmId: string) {
  if (typeof document === "undefined" || !gtmId) return;
  if (document.getElementById("ut-gtm-script")) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.id = "ut-gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

export function TrackingSuite() {
  const pathname = usePathname();
  const t = useTranslations("common");
  const [consentState, setConsentState] = useState<
    "unknown" | "accepted" | "declined"
  >("unknown");

  useEffect(() => {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "accepted") {
      setConsentState("accepted");
      if (GTM_ID) loadGtmScript(GTM_ID);
    } else if (stored === "declined") {
      setConsentState("declined");
    }
  }, []);

  useEffect(() => {
    if (consentState === "accepted" && GTM_ID) {
      loadGtmScript(GTM_ID);
    }
  }, [consentState]);

  useEffect(() => {
    const utms = getUtmParamsFromUrl();
    pushDataLayer("page_view", {
      page_path: pathname,
      ...utms,
    });

    if (pathname === "/guides" || pathname === "/cement-for-your-home") {
      setAudienceFlag("DISCOVER", true);
    }
    if (pathname === "/contact") {
      setAudienceFlag("CONSULT", true);
    }
  }, [pathname]);

  useEffect(() => {
    let fired75 = false;
    const onScroll = () => {
      if (fired75) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (window.scrollY / docHeight) * 100;
      if (pct >= 75) {
        fired75 = true;
        pushDataLayer("scroll_75", { page_path: pathname });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleAccept = () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "accepted");
    setConsentState("accepted");
  };

  const handleDecline = () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
    setConsentState("declined");
  };

  if (consentState !== "unknown") {
    return null;
  }

  return (
    <aside
      aria-label="Analytics consent"
      className="fixed bottom-20 left-4 right-4 z-40 mx-auto max-w-xl rounded-xl border border-brand-warm-border bg-brand-surface p-4 shadow-xl md:bottom-4"
    >
      <p className="text-sm text-brand-black">{t("consentMessage")}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleAccept}
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-brand-yellow px-4 text-sm font-bold text-brand-black ring-1 ring-brand-black/15 hover:bg-brand-yellow-hover"
        >
          {t("consentAccept")}
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-brand-warm-border bg-brand-off-white px-4 text-sm font-semibold text-brand-black hover:bg-brand-surface-alt"
        >
          {t("consentDecline")}
        </button>
      </div>
    </aside>
  );
}
