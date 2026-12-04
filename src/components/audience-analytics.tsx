"use client";

import { Analytics } from "@vercel/analytics/next";
import { publicAnalyticsUrl } from "@/lib/analytics";

export function AudienceAnalytics() {
  return <Analytics beforeSend={(event) => {
    const url = publicAnalyticsUrl(event.url);
    return url === null ? null : { ...event, url };
  }}/>;
}
