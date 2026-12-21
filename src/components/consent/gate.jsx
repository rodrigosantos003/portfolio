"use client";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  getAnalyticsConsent,
  isAnalyticsAllowed,
} from "@/lib/analytics-consent";
import { useConsent, useReady } from "./use-consent";

function shouldSendEvent() {
  return isAnalyticsAllowed(getAnalyticsConsent());
}

export default function AnalyticsGate() {
  const ready = useReady();
  const consent = useConsent();

  if (!ready || !isAnalyticsAllowed(consent)) return null;

  return (
    <>
      <Analytics beforeSend={(event) => (shouldSendEvent() ? event : null)} />
      <SpeedInsights beforeSend={(data) => (shouldSendEvent() ? data : null)} />
    </>
  );
}
