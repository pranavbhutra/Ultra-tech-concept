declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __utAudienceFlags?: {
      DISCOVER?: boolean;
      PLAN?: boolean;
      CONSULT?: boolean;
    };
  }
}

export const CONSENT_STORAGE_KEY = "ut_tracking_consent";

export function hasTrackingConsent(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
}

export function pushDataLayer(
  event: string,
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...payload,
  });
}

export function setAudienceFlag(
  flag: "DISCOVER" | "PLAN" | "CONSULT",
  value: boolean
): void {
  if (typeof window === "undefined") return;
  window.__utAudienceFlags = window.__utAudienceFlags || {};
  window.__utAudienceFlags[flag] = value;

  pushDataLayer("audience_flag_update", {
    audience_flag: flag,
    audience_value: value,
  });
}

export function getUtmParamsFromUrl(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utms: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const val = params.get(key);
    if (val) utms[key] = val;
  }
  return utms;
}
