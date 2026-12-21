"use client";

import {
  isAnalyticsAllowed,
  setAnalyticsConsent,
} from "@/lib/analytics-consent";
import { useConsent, useReady } from "./use-consent";

export default function ConsentToggle() {
  const ready = useReady();
  const enabled = isAnalyticsAllowed(useConsent());

  function toggle() {
    setAnalyticsConsent(enabled ? "denied" : "granted");
  }

  if (!ready) return null;

  return (
    <section className="consent-toggle" aria-labelledby="analytics-preferences">
      <h2 id="analytics-preferences">Analytics Preferences</h2>
      <p>
        Analytics and performance measurement are enabled by default. You can
        opt out below. Changes take effect immediately; reload the page if
        scripts were already loaded.
      </p>
      <label className="consent-toggle__label">
        <input
          type="checkbox"
          checked={enabled}
          onChange={toggle}
          className="consent-toggle__input"
        />
        <span>Allow analytics and performance measurement</span>
      </label>
    </section>
  );
}
