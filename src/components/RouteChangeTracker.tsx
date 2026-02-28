'use client';

import { useEffect, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * --------------------------------------------------------------------------------
 * GOOGLE TAG MANAGER (GTM) CONFIGURATION GUIDE
 * --------------------------------------------------------------------------------
 * To make this tracker work, you MUST configure your GTM Container as follows:
 *
 * 1. Create a TRIGGER:
 *    - Name: "Custom Page View" (or similar)
 *    - Trigger Type: "Custom Event"
 *    - Event Name: "page_view"  <-- MUST match the event name pushed below
 *    - This trigger fires on: "All Custom Events"
 *
 * 2. Update your TAGS:
 *    - For GA4 Configuration Tag:
 *      - Add the "Custom Page View" trigger to the Firing Triggers.
 *      - Ideally, keep "All Pages" for the initial load, and use this for SPA navigations.
 *      OR
 *      - Use ONLY this trigger if you disable the built-in "Page View" in GA4 config 
 *        (but usually "All Pages" + "Custom Page View" is the safest standard setup).
 *
 * 3. Variables:
 *    - Ensure "Page Path" variable is enabled.
 * --------------------------------------------------------------------------------
 */

declare global {
  interface Window {
    dataLayer: any[];
  }
}

function Tracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // We use a ref to track the first render to avoid duplicating the "All Pages" hit
  // that GTM/GA4 fires automatically on the initial script load.
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    // Skip the first render because the GTM snippet in layout.tsx already handles
    // the initial page load tracking.
    if (isFirstRender.current) {
      console.log('[Analytics] Skipping first render (handled by main GTM script)');
      isFirstRender.current = false;
      return;
    }

    const fullUrl = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');

    console.log('[Analytics] Route change detected. Pushing "page_view" event.');
    console.log('[Analytics] Path:', fullUrl);

    // Ensure dataLayer exists
    window.dataLayer = window.dataLayer || [];

    // Push the event.
    // NOTE: We don't need to manually call 'gtag' here if GTM is set up correctly.
    // The 'page_view' Custom Event in GTM should trigger the GA4 tag.
    window.dataLayer.push({
      event: 'page_view',
      page_path: fullUrl,
      page_title: document.title, // Optional but helpful
    });

  }, [pathname, searchParams]);

  return null;
}

export default function RouteChangeTracker() {
  return (
    <Suspense fallback={null}>
      <Tracker />
    </Suspense>
  );
}
