"use client"

import * as React from "react"
import { Palette } from "lucide-react"

import { useVariant } from "@/components/variant-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export function VariantSwitcher() {
  const { setVariant } = useVariant()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="text-inherit hover:bg-white/20 hover:text-inherit">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle variant</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setVariant("v1")}>
          V1
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setVariant("v2")}>
          V2
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setVariant("v3")}>
          V3
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setVariant("v4")}>
          V4
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
