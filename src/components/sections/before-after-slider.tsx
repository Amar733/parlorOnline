
"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import Autoplay from "embla-carousel-autoplay"
import { useVariant } from "../variant-provider"
import type { BeforeAfterItem, SectionHeading } from "@/lib/types"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "../ui/card"
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { getSectionHeading } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { API_BASE_URL } from "@/lib/config";

// Hook to check for media queries
function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => {
      setMatches(media.matches);
    };
    // Support for both new and deprecated syntax
    try {
        media.addEventListener("change", listener);
    } catch (e) {
        media.addListener(listener);
    }
    
    return () => {
        try {
            media.removeEventListener("change", listener);
        } catch (e) {
            media.removeListener(listener);
        }
    };
  }, [matches, query]);

  return matches;
}


function V1Slider({ items, heading }: { items: BeforeAfterItem[], heading: SectionHeading }) {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <section className="w-full py-8 sm:py-12 md:py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight">
            {heading.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: "start",
            loop: true,
            watchDrag: !isMobile,
          }}
          className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-6xl mx-auto mt-8 sm:mt-10 md:mt-12"
        >
          <CarouselContent className="-ml-2 sm:-ml-4">
            {items.map((item) => (
              <CarouselItem key={item.id} className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                <div className="h-full">
                  <Card className="overflow-hidden shadow-md transition-shadow hover:shadow-xl h-full">
                    <CardContent className="p-3 sm:p-4">
                      <div onTouchMove={(e) => e.stopPropagation()}>
                        <ReactCompareSlider
                          itemOne={<ReactCompareSliderImage src={buildImageUrl(item.beforeImageUrl)} alt={`Before - ${item.title}`} />}
                          itemTwo={<ReactCompareSliderImage src={buildImageUrl(item.afterImageUrl)} alt={`After - ${item.title}`} />}
                          className="rounded-md overflow-hidden aspect-square rcs-handle-icon"
                        />
                      </div>
                      <div className="mt-3 sm:mt-4">
                        <h3 className="text-base sm:text-lg font-semibold leading-tight">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 sm:-left-12" />
          <CarouselNext className="right-0 sm:-right-12" />
        </Carousel>
      </div>
    </section>
  )
}

function V2Slider({ items, heading }: { items: BeforeAfterItem[], heading: SectionHeading }) {
    const plugin = React.useRef(
      Autoplay({ delay: 6000, stopOnInteraction: true })
    );
    const isMobile = useMediaQuery("(max-width: 768px)");

    return (
        <section className="w-full py-8 sm:py-12 md:py-16 lg:py-24 bg-secondary/20">
            <div className="container mx-auto text-center px-4 sm:px-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-primary font-headline mb-3 sm:mb-4 leading-tight">{heading.title}</h2>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12 leading-relaxed">
                    {heading.subtitle}
                </p>

                <Carousel
                    plugins={[plugin.current]}
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    onTouchStart={plugin.current.stop}
                    onTouchEnd={() => setTimeout(() => plugin.current.reset(), 3000)}
                    opts={{ align: items.length <= 3 ? "center" : "start", loop: items.length > 3, watchDrag: !isMobile }}
                    className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto"
                >
                    <CarouselContent className={`${items.length <= 3 ? 'justify-center' : ''} -ml-3 sm:-ml-4 md:-ml-6`}>
                        {items.map((item) => (
                            <CarouselItem key={item.id} className="pl-3 sm:pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                                <div className="h-full">
                                    <Card className="rounded-xl overflow-hidden shadow-lg bg-card group h-full">
                                        <CardContent className="p-0 h-full flex flex-col">
                                            <div className="overflow-hidden rounded-t-xl flex-shrink-0" onTouchMove={(e) => e.stopPropagation()}>
                                                <ReactCompareSlider
                                                    itemOne={<ReactCompareSliderImage src={buildImageUrl(item.beforeImageUrl)} alt={`Before - ${item.title}`} />}
                                                    itemTwo={<ReactCompareSliderImage src={buildImageUrl(item.afterImageUrl)} alt={`After - ${item.title}`} />}
                                                    className="aspect-square group-hover:scale-105 transition-transform duration-300 rcs-handle-icon"
                                                />
                                            </div>
                                            <div className="p-4 sm:p-6 text-left flex-grow flex flex-col justify-between min-h-[120px]">
                                                <div>
                                                    <h3 className="text-base sm:text-lg font-normal text-primary leading-tight mb-2">{item.title}</h3>
                                                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed line-clamp-3">{item.description}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-1 sm:left-2" />
                    <CarouselNext className="right-1 sm:right-2" />
                </Carousel>
            </div>
        </section>
    )
}

function V3Slider({ items, heading }: { items: BeforeAfterItem[], heading: SectionHeading }) {
    const plugin = React.useRef(
      Autoplay({ delay: 6000, stopOnInteraction: true })
    );
    const isMobile = useMediaQuery("(max-width: 768px)");

    return (
        <section className="w-full py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
                    <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight text-foreground font-headline leading-tight">
                            {heading.title}
                        </h2>
                        <div className="w-16 sm:w-20 md:w-24 h-1 sm:h-1.5 bg-primary mx-auto lg:mx-0" />
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                            {heading.subtitle}
                        </p>
                    </div>
                    <div className="lg:row-start-1 lg:col-start-2 mx-auto w-full">
                        <Carousel
                            plugins={[plugin.current]}
                            onMouseEnter={plugin.current.stop}
                            onMouseLeave={plugin.current.reset}
                            onTouchStart={plugin.current.stop}
                            onTouchEnd={() => setTimeout(() => plugin.current.reset(), 3000)}
                            opts={{ loop: true, watchDrag: !isMobile }}
                            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto"
                        >
                            <CarouselContent>
                                {items.map((item) => (
                                    <CarouselItem key={item.id}>
                                        <Card className="border-none shadow-none bg-transparent">
                                            <CardContent className="p-0">
                                                <div onTouchMove={(e) => e.stopPropagation()}>
                                                    <ReactCompareSlider
                                                        itemOne={<ReactCompareSliderImage src={buildImageUrl(item.beforeImageUrl)} alt={`Before - ${item.title}`} />}
                                                        itemTwo={<ReactCompareSliderImage src={buildImageUrl(item.afterImageUrl)} alt={`After - ${item.title}`} />}
                                                        className="rounded-2xl overflow-hidden shadow-xl aspect-square rcs-handle-icon"
                                                    />
                                                </div>
                                                <div className="mt-4 sm:mt-6 text-center">
                                                    <h3 className="text-lg sm:text-xl md:text-2xl font-normal leading-tight">{item.title}</h3>
                                                    <p className="text-muted-foreground mt-1 text-sm sm:text-base leading-relaxed">{item.description}</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="-left-2 sm:-left-4" />
                            <CarouselNext className="-right-2 sm:-right-4" />
                        </Carousel>
                    </div>
                </div>
            </div>
        </section>
    )
}

export function BeforeAfterSlider({ items }: { items: BeforeAfterItem[] }) {
  const { variant } = useVariant()
  const [mounted, setMounted] = React.useState(false)
  const [heading, setHeading] = useState<SectionHeading | null>(null);
  const safeItems = Array.isArray(items) ? items : [];

  React.useEffect(() => {
    setMounted(true)
    async function fetchHeading() {
      try {
        const response = await fetch(`${API_BASE_URL}/home/beforeAfterHeader`);
        const data = await response.json();
        if (data.success === false) {
          setHeading(null);
        } else {
          setHeading(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch before-after header:', error);
        setHeading(null);
      }
    }
    fetchHeading();
  }, [])

  if (!mounted || !heading || heading.isEnable === false || safeItems.length === 0) {
    return null;
  }

  switch (variant) {
    case "v2":
      return <V2Slider items={safeItems} heading={heading} />
    case "v3":
      return <V3Slider items={safeItems} heading={heading} />
    default:
      return <V1Slider items={safeItems} heading={heading} />
  }
}
