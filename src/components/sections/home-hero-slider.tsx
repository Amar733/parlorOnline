"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import { useBookAppointment } from "@/hooks/use-book-appointment";
import { BookAppointmentModal } from "@/components/book-appointment-modal";
import { ActionButton } from "@/components/action-button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useVariant } from "../variant-provider";
import type { CarouselSlide } from "@/lib/types";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { sanitizeHtml } from "@/lib/sanitize";

function V1HeroSlider({ slides }: { slides: CarouselSlide[] }) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true }),
  );
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[85vh] w-full">
                <Image
                  src={buildImageUrl(slide.image)}
                  alt={slide.headline_main}
                  data-ai-hint="clinic hero image"
                  fill
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 flex h-full items-center justify-center text-center text-white">
                  <div className="container max-w-4xl space-y-4 sm:space-y-6 px-4 sm:px-6">
                    <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight font-headline leading-tight"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeHtml(slide.headline_main),
                      }}
                    />
                    <div
                      className="text-sm sm:text-lg md:text-xl leading-6 sm:leading-8 text-white/90 max-w-2xl mx-auto"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeHtml(slide.description),
                      }}
                    />
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-x-6 sm:gap-y-4 pt-2 sm:pt-4">
                      <ActionButton button={slide.primaryButton} className="w-full sm:w-auto" />
                      <ActionButton button={slide.secondaryButton} variant="outline" className="w-full sm:w-auto text-white border-white/50 bg-white/10 hover:bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {slides.length > 1 && (
          <>
            <CarouselPrevious className="left-2 sm:left-4 top-1/3 sm:top-1/2" />
            <CarouselNext className="right-2 sm:right-4 top-1/3 sm:top-1/2" />
            <CarouselDots className="mt-4" />
          </>
        )}
      </Carousel>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V2HeroSlider({ slides }: { slides: CarouselSlide[] }) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true }),
  );
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <section className="bg-secondary/20 py-8 sm:py-12 md:py-16 lg:py-24">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{ loop: true }}
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="container mx-auto px-4 sm:px-6">
                  <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
                    <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
                      <p className="font-semibold text-primary text-sm sm:text-base"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.headline_small),
                        }}
                      />
                      <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal font-headline leading-tight"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.headline_main),
                        }}
                      />
                      <div
                        className="text-sm sm:text-lg md:text-xl text-muted-foreground leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.description),
                        }}
                      />
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
                        <ActionButton button={slide.primaryButton} className="w-full sm:w-auto" />
                        <ActionButton button={slide.secondaryButton} variant="outline" className="w-full sm:w-auto" />
                      </div>
                    </div>
                    <div className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] order-first lg:order-last">
                      <Image
                        src={buildImageUrl(slide.image)}
                        alt={slide.headline_main}
                        data-ai-hint="clinic image"
                        fill
                        className="rounded-lg shadow-xl"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {slides.length > 1 && (
            <>
              <CarouselPrevious className="left-2 sm:left-4 top-1/3 sm:top-1/2" />
              <CarouselNext className="right-2 sm:right-4 top-1/3 sm:top-1/2" />
            </>
          )}
        </Carousel>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V3HeroSlider({ slides }: { slides: CarouselSlide[] }) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true }),
  );
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-screen w-full">
                <Image
                  src={buildImageUrl(slide.image)}
                  alt={slide.headline_main}
                  data-ai-hint="modern clinic"
                  fill
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/50 to-black/80" />
                <div className="relative z-10 flex h-full items-center justify-center text-center text-white px-4 sm:px-6">
                  <div className="container max-w-7xl">
                    <div className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl space-y-4 sm:space-y-6 bg-black/30 backdrop-blur-md p-4 sm:p-6 md:p-8 rounded-lg">
                      <p className="font-semibold text-secondary text-sm sm:text-base"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.headline_small),
                        }}
                      />
                      <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight font-headline leading-tight"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.headline_main),
                        }}
                      />
                      <div
                        className="text-xs sm:text-base md:text-lg lg:text-xl leading-6 sm:leading-8 text-white/90"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(slide.description),
                        }}
                      />
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-x-6 sm:gap-y-4 pt-2 sm:pt-4">
                        <ActionButton button={slide.primaryButton} variant="secondary" className="w-full sm:w-auto" />
                        <ActionButton button={slide.secondaryButton} variant="outline" className="w-full sm:w-auto text-white border-white/50 bg-transparent hover:bg-white/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {slides.length > 1 && (
          <>
            <CarouselPrevious className="absolute left-2 sm:left-4 md:left-6 top-1/3 sm:top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 border-white/20 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
            <CarouselNext className="absolute right-2 sm:right-4 md:right-6 top-1/3 sm:top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 border-white/20 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
          </>
        )}
      </Carousel>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

export function HomeHeroSlider({ slides }: { slides: CarouselSlide[] }) {
  const { variant } = useVariant();
  const [mounted, setMounted] = React.useState(false);
  const safeSlides = Array.isArray(slides) ? slides : [];

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || safeSlides.length === 0) {
    return null;
  }

  switch (variant) {
    case "v2":
      return <V2HeroSlider slides={safeSlides} />;
    case "v3":
      return <V3HeroSlider slides={safeSlides} />;
    default:
      return <V1HeroSlider slides={safeSlides} />;
  }
}
