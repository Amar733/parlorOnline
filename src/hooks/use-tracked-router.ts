"use client";

import { useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

export function useTrackedRouter() {
  const router = useRouter();

  const push = useCallback((url: string) => {
    router.push(url);
  }, [router]);

  return useMemo(() => ({ ...router, push }), [router, push]);
}
