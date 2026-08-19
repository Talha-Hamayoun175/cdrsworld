type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, payload?: AnalyticsPayload) {
  if (process.env.NODE_ENV === "development") {
    console.info("[analytics:event]", name, payload ?? {});
  }
}

export function trackPageView(path: string) {
  if (process.env.NODE_ENV === "development") {
    console.info("[analytics:page]", path);
  }
}
