type EventName =
  "click_whatsapp_mindoc" | "click_google_maps" | "select_branch_tab";
type Payload = { branchId?: string; serviceId?: string };

declare global {
  interface Window {
    gtag?: (action: "event", name: EventName, payload: Payload) => void;
  }
}

export function trackEvent(name: EventName, payload: Payload = {}) {
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_GA_ID) return;
  window.gtag?.("event", name, payload);
}
