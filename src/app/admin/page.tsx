
"use client";

import * as React from "react";
import { useTheme } from "@/components/theme-provider";
import { useVariant } from "@/components/variant-provider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Loader2 } from "lucide-react";
import type { AppConfig, Palette, Variant } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { getSettings, updateSettings } from "@/lib/api";

// This is the same config from palette-switcher to render the color previews
const paletteColors = {
  default: { primary: "hsl(173 80% 25%)", secondary: "hsl(174 65% 85%)" },
  green: { primary: "hsl(142 76% 36%)", secondary: "hsl(142 50% 90%)" },
  blue: { primary: "hsl(217 91% 60%)", secondary: "hsl(216 100% 97%)" },
  rose: { primary: "hsl(347 77% 58%)", secondary: "hsl(347 30% 92%)" },
  indigo: { primary: "hsl(245 86% 59%)", secondary: "hsl(245 50% 93%)" },
  orange: { primary: "hsl(25 95% 53%)", secondary: "hsl(25 50% 94%)" },
  slate: { primary: "hsl(215 39% 51%)", secondary: "hsl(215 20% 92%)" },
  stone: { primary: "hsl(35 22% 50%)", secondary: "hsl(35 15% 91%)" },
  violet: { primary: "hsl(262 82% 62%)", secondary: "hsl(262 50% 93%)" },
  teal: { primary: "hsl(180 75% 40%)", secondary: "hsl(180 40% 90%)" },
  red: { primary: "hsl(0 72% 51%)", secondary: "hsl(0 80% 96%)" },
};

export default function AdminPage() {
  const { theme, setTheme, themes, palette, setPalette } = useTheme();
  const { variant, setVariant } = useVariant();
  const { toast } = useToast();
  const [mounted, setMounted] = React.useState(false);
  const [tempVariant, setTempVariant] = React.useState<Variant>(variant);
  const [tempPalette, setTempPalette] = React.useState<Palette>(palette);

  React.useEffect(() => {
    setMounted(true);
    setTempVariant(variant);
    setTempPalette(palette);
  }, [variant, palette]);

  const handleVariantChange = (v: Variant) => {
    setTempVariant(v);
    setVariant(v); // Apply immediately for preview
  };

  const handlePaletteChange = (p: Palette) => {
    setTempPalette(p);
    setPalette(p); // Apply immediately for preview
  };

  const handleSave = async () => {
    try {
      const result = await updateSettings(tempVariant, tempPalette);
      if (result.success) {
        setVariant(tempVariant);
        setPalette(tempPalette);
        toast({
          title: "Settings Saved!",
          description: "Your changes have been saved successfully.",
        });
      } else {
        throw new Error(result.message || 'Failed to save');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save settings.",
        variant: "destructive",
      });
    }
  };



  if (!mounted) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">Admin Control Panel</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Control the look and feel of the entire application from here.
        </p>
      </div>

      <div className="space-y-12">
        <Card>
          <CardHeader>
            <CardTitle>UI Variant</CardTitle>
            <CardDescription>Select the layout and component style for the entire site.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            {(["v1", "v2", "v3", "v4"] as const).map((v) => (
              <Button
                key={v}
                variant={tempVariant === v ? "default" : "outline"}
                onClick={() => handleVariantChange(v)}
                className="text-lg px-6 py-6"
              >
                {v.toUpperCase()}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
            <CardDescription>Choose a global color scheme. This will apply to all UI variants.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Object.keys(paletteColors).map((p) => (
              <div key={p} className="space-y-2">
                <button
                  onClick={() => handlePaletteChange(p as Palette)}
                  className={cn(
                    "w-full h-24 rounded-lg border-2 flex items-center justify-center",
                    tempPalette === p ? "border-primary ring-2 ring-primary" : "border-muted"
                  )}
                >
                  <div
                    className="h-16 w-16 rounded-full border border-border"
                    style={{
                      background: `linear-gradient(to right, ${
                        paletteColors[p as keyof typeof paletteColors].primary
                      } 50%, ${paletteColors[p as keyof typeof paletteColors].secondary} 50%)`,
                    }}
                  />
                   {tempPalette === p && <Check className="h-8 w-8 text-white absolute" style={{ textShadow: '0 0 5px black' }} />}
                </button>
                <p className="text-center text-sm font-medium capitalize">{p}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Theme Mode</CardTitle>
            <CardDescription>Switch between light and dark mode, or follow the system preference.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            {(themes as string[]).map((t) => (
               <Button
                key={t}
                variant={theme === t ? "default" : "outline"}
                onClick={() => setTheme(t)}
                className="capitalize"
              >
                {t}
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end mt-8">
          <Button size="lg" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
