"use client";

import { useConfigSync } from '@/hooks/use-config-sync';

export function ConfigSync() {
  useConfigSync();
  return null;
}