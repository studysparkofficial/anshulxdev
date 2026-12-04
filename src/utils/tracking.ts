import type { UTMParams } from '../types';

const UTM_STORAGE_KEY = 'anshulxdev_utm_params';
const CONSENT_STORAGE_KEY = 'anshulxdev_analytics_consent';

export type ConsentStatus = 'granted' | 'denied' | 'unset';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function captureAndGetUTMParams(): UTMParams {
  if (typeof window === 'undefined') return {};

  const searchParams = new URLSearchParams(window.location.search);
  const keys: (keyof UTMParams)[] = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
  ];

  const existingRaw = sessionStorage.getItem(UTM_STORAGE_KEY);
  let stored: UTMParams = {};
  if (existingRaw) {
    try {
      stored = JSON.parse(existingRaw) as UTMParams;
    } catch {
      stored = {};
    }
  }

  let updated = false;
  for (const key of keys) {
    const val = searchParams.get(key);
    if (val && val.trim().length > 0) {
      stored[key] = val.trim();
      updated = true;
    }
  }

  if (!stored.landing_page) {
    stored.landing_page = window.location.pathname + window.location.search;
    updated = true;
  }

  if (updated) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage quota errors
    }
  }

  return stored;
}

export function getConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'granted' || value === 'denied') return value;
  } catch {
    // Ignore storage errors
  }
  return 'unset';
}

export function setConsentStatus(status: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage errors
  }

  if (status === 'granted') {
    loadGtagIfConfigured();
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted',
      });
    }
  } else if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });
  }
}

let gtagLoaded = false;

export function loadGtagIfConfigured(): void {
  if (typeof window === 'undefined' || gtagLoaded) return;
  const gtagId = import.meta.env.VITE_GTAG_ID as string | undefined;
  if (!gtagId || !gtagId.trim()) return;
  if (getConsentStatus() !== 'granted') return;

  gtagLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', gtagId.trim());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId.trim())}`;
  document.head.appendChild(script);
}

/**
 * Fires Google Ads / GA4 conversion event ONLY after a verified successful enquiry submission
 * and only when analytics consent is granted.
 */
export function trackEnquiryConversion(packageId: string): void {
  if (typeof window === 'undefined') return;
  if (getConsentStatus() !== 'granted') return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', 'generate_lead', {
    event_category: 'enquiry',
    event_label: packageId,
  });

  const conversionSendTo = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_SEND_TO as string | undefined;
  if (conversionSendTo && conversionSendTo.trim()) {
    window.gtag('event', 'conversion', {
      send_to: conversionSendTo.trim(),
    });
  }
}
