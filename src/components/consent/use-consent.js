"use client";

import { useSyncExternalStore } from "react";
import {
    CONSENT_CHANGE_EVENT,
    getAnalyticsConsent,
} from "@/lib/analytics-consent";

function subscribe(callback) {
    window.addEventListener(CONSENT_CHANGE_EVENT, callback);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
}

export function useConsent() {
    return useSyncExternalStore(subscribe, getAnalyticsConsent, () => null);
}

export function useReady() {
    return useSyncExternalStore(subscribe, () => true, () => false);
}