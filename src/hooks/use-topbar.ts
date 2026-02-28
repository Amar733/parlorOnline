"use client";

import { useState, useEffect } from "react";
import type { TopbarData } from "@/lib/types";

let cachedTopbarData: TopbarData | null = null;
let listeners: Set<(data: TopbarData | null) => void> = new Set();

export function setTopbarData(data: TopbarData | null) {
  cachedTopbarData = data;
  listeners.forEach((listener) => listener(data));
}

export function useTopbar() {
  const [topbarData, setTopbarDataState] = useState<TopbarData | null>(cachedTopbarData);

  useEffect(() => {
    listeners.add(setTopbarDataState);
    return () => {
      listeners.delete(setTopbarDataState);
    };
  }, []);

  return topbarData;
}
