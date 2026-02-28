
"use client"

import * as React from "react"
import type { Palette } from "@/lib/types"
import { getSettings } from "@/lib/api"

type ThemeProviderState = {
  theme: string
  setTheme: (theme: string) => void
  themes: string[]
  palette: Palette
  setPalette: (palette: Palette) => void
  palettes: Palette[]
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  themes: ["light", "dark", "system"],
  palette: "default",
  setPalette: () => null,
  palettes: ["default", "green", "blue", "rose", "indigo", "orange", "slate", "stone", "violet", "teal", "red"],
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

const applyTheme = (theme: string, palette: Palette) => {
    const root = window.document.documentElement
    
    // Apply dark/light theme
    const currentTheme = theme === 'system' 
      ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' 
      : theme;
      
    root.classList.remove('light', 'dark')
    root.classList.add(currentTheme)

    // Apply color palette
    const allPalettes: Palette[] = ["default", "green", "blue", "rose", "indigo", "orange", "slate", "stone", "violet", "teal", "red"];
    allPalettes.forEach(p => root.classList.remove(`palette-${p}`))
    root.classList.add(`palette-${palette}`)
    
    console.log('Applied theme:', currentTheme, 'palette:', palette)
    console.log('HTML classes:', root.className)
}


interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: string
  storageKey?: string
  themes?: string[]
  enableSystem?: boolean
  defaultPalette?: Palette
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "ui-theme",
  themes = ["light", "dark", "system"],
  enableSystem = true,
  defaultPalette = "default",
}: ThemeProviderProps) {

  const [theme, setThemeState] = React.useState<string>(() => {
     if (typeof window === 'undefined') return defaultTheme;
     return localStorage.getItem(storageKey) || defaultTheme
  })
  const [palette, setPaletteState] = React.useState<Palette>(defaultPalette)

  React.useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getSettings();
        if (settings.data?.colorPalette) {
          setPaletteState(settings.data.colorPalette as Palette);
        }
      } catch (error) {
        console.error('Failed to fetch settings:', error);
      }
    }
    fetchSettings();
  }, []);



  React.useEffect(() => {
    applyTheme(theme, palette)
  }, [theme, palette])

  // This effect handles system theme changes
  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = () => {
      const storedTheme = localStorage.getItem(storageKey)
      if (storedTheme === 'system' || !storedTheme) {
        applyTheme('system', palette)
      }
    }
    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [palette, storageKey])
  



  const setTheme = React.useCallback((newTheme: string) => {
    localStorage.setItem(storageKey, newTheme)
    setThemeState(newTheme)
  }, [storageKey])
  
  const setPalette = React.useCallback((newPalette: Palette) => {
    setPaletteState(newPalette)
  }, [])

  return (
    <ThemeProviderContext.Provider value={{ 
        theme, 
        setTheme, 
        themes, 
        palette, 
        setPalette, 
        palettes: ["default", "green", "blue", "rose", "indigo", "orange", "slate", "stone", "violet", "teal", "red"] 
    }}>
      {children}
    </ThemeProviderContext.Provider>
  )
}
