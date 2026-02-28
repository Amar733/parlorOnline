"use client";

import { useEffect, useState } from "react";
import { getHomepageAbout, getAboutHighlights } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { useVariant } from "@/components/variant-provider";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { ContentBlock } from "@/components/sections/content-block";
import type { HomepageAbout } from "@/lib/types";

type AboutHighlight = { id: string; icon: string; title: string; description: string };

function HighlightsSection({ highlights }: { highlights: AboutHighlight[] }) {
  const { variant } = useVariant();
  
  if (variant === 'v4') {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-br from-secondary/10 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6">
         
          
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={highlight.id} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/80 backdrop-blur-sm">
                <div className="absolute top-4 right-4 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                  #{String(index + 1).padStart(2, '0')}
                </div>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Image 
                      src={buildImageUrl(highlight.icon)} 
                      alt={highlight.title}
                      width={32}
                      height={32}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6">
        
        
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight) => (
            <Card key={highlight.id} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 mx-auto mb-4">
                  <Image 
                    src={buildImageUrl(highlight.icon)} 
                    alt={highlight.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-16">
      <Skeleton className="h-96 w-full mb-12" />
      <div className="grid md:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-48 w-full" />
        ))}
      </div>
    </div>
  );
}

export default function AboutPageClient() {
  const [homepageAbout, setHomepageAbout] = useState<HomepageAbout | null>(null);
  const [highlights, setHighlights] = useState<AboutHighlight[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [aboutData, highlightsData] = await Promise.all([
          getHomepageAbout(),
          getAboutHighlights()
        ]);
        setHomepageAbout(aboutData.data);
        setHighlights(highlightsData.data);
      } catch (error) {
        console.error("Failed to fetch about data:", error);
      } finally {
        setMounted(true);
      }
    }
    fetchData();
  }, []);

  if (!mounted || !homepageAbout) {
    return <AboutPageSkeleton />;
  }

  return (
    <>
      <ContentBlock content={homepageAbout} />
      <HighlightsSection highlights={highlights} />
    </>
  );
}