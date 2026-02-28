
"use client"

import * as React from "react"
import type { Variant } from "@/lib/types";
import { getSettings } from "@/lib/api";

type VariantProviderProps = {
  children: React.ReactNode
  defaultVariant?: Variant
}

type VariantProviderState = {
  variant: Variant
  setVariant: (variant: Variant) => void
}

const initialState: VariantProviderState = {
  variant: "v1",
  setVariant: () => null,
}

const VariantProviderContext = React.createContext<VariantProviderState>(initialState)

export function VariantProvider({
  children,
  defaultVariant = "v1",
  ...props
}: VariantProviderProps) {
  const [variant, setVariantState] = React.useState<Variant>(defaultVariant)

  React.useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getSettings();
        if (settings.data?.version) {
          setVariantState(settings.data.version as Variant);
        }
      } catch (error) {
        console.error('Failed to fetch settings:', error);
      }
    }
    fetchSettings();
  }, []);



  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("v1", "v2", "v3", "v4")
    root.classList.add(variant)
  }, [variant])

  const value = {
    variant,
    setVariant: (variant: Variant) => {
      setVariantState(variant)
    },
  }

  return (
    <VariantProviderContext.Provider {...props} value={value}>
      {children}
    </VariantProviderContext.Provider>
  )
}

export const useVariant = () => {
  const context = React.useContext(VariantProviderContext)

  if (context === undefined)
    throw new Error("useVariant must be used within a VariantProvider")

  return context
}
