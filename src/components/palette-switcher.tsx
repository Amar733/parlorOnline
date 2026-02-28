
"use client"

import * as React from "react"
import { Paintbrush } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const paletteColors = {
  default: {
    primary: "hsl(173 80% 25%)",
    secondary: "hsl(174 65% 85%)",
  },
  green: {
    primary: "hsl(142 76% 36%)",
    secondary: "hsl(142 50% 90%)",
  },
  blue: {
    primary: "hsl(217 91% 60%)",
    secondary: "hsl(216 100% 97%)",
  },
  rose: {
    primary: "hsl(347 77% 58%)",
    secondary: "hsl(347 30% 92%)",
  },
  indigo: {
    primary: "hsl(245 86% 59%)",
    secondary: "hsl(245 50% 93%)",
  },
  orange: {
    primary: "hsl(25 95% 53%)",
    secondary: "hsl(25 50% 94%)",
  },
  slate: {
    primary: "hsl(215 39% 51%)",
    secondary: "hsl(215 20% 92%)",
  },
  stone: {
    primary: "hsl(35 22% 50%)",
    secondary: "hsl(35 15% 91%)",
  },
  violet: {
    primary: "hsl(262 82% 62%)",
    secondary: "hsl(262 50% 93%)",
  },
  teal: {
    primary: "hsl(180 75% 40%)",
    secondary: "hsl(180 40% 90%)",
  },
  red: {
    primary: "hsl(0 72% 51%)",
    secondary: "hsl(0 80% 96%)",
  },
}

export function PaletteSwitcher() {
  const { setPalette, palettes } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="text-inherit hover:bg-white/20 hover:text-inherit">
          <Paintbrush className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle palette</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {palettes.map((palette) => (
          <DropdownMenuItem key={palette} onClick={() => setPalette(palette)} className="gap-2">
            <div
              className="h-5 w-5 rounded-full border border-border"
              style={{
                background: `linear-gradient(to right, ${
                  paletteColors[palette as keyof typeof paletteColors].primary
                } 50%, ${paletteColors[palette as keyof typeof paletteColors].secondary} 50%)`,
              }}
            />
            {palette.charAt(0).toUpperCase() + palette.slice(1)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
    
