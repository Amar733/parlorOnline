"use client";

import { useState, useEffect } from "react";
import type { Testimonial, SectionHeading } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Star, Clock, Quote } from "lucide-react";
import { useVariant } from "../variant-provider";
import { getTestimonialsHeader } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { sanitizeHtml } from "@/lib/sanitize";

function TestimonialCard({
  testimonial,
  variant,
}: {
  testimonial: Testimonial;
  variant?: string;
}) {
  if (variant === "v4") {
    return (
      <Card className="h-full group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/80 backdrop-blur-sm">
        <div className="absolute top-4 right-4 bg-primary/10 text-primary p-2 rounded-full">
          <Quote className="h-4 w-4" />
        </div>
        <CardContent className="p-6 h-full flex flex-col">
          {testimonial.rating > 0 && (
            <div className="flex items-center gap-0.5 text-yellow-500 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < testimonial.rating
                      ? "fill-current"
                      : "text-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          )}
          <blockquote className="text-base italic text-foreground/90 mb-6 leading-relaxed flex-grow" dangerouslySetInnerHTML={{ __html: sanitizeHtml(`"${testimonial.quote}"`) }} />
          <div className="flex items-center gap-3">
            <Image
              src={buildImageUrl(testimonial.avatarUrl)}
              alt={`Avatar of ${testimonial.name}`}
              data-ai-hint="person headshot"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="font-normal text-foreground">
                {testimonial.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {testimonial.title}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardContent className="flex flex-col items-center justify-center p-4 sm:p-6 text-center h-full">
        <Image
          src={buildImageUrl(testimonial.avatarUrl)}
          alt={`Avatar of ${testimonial.name}`}
          data-ai-hint="person headshot"
          width={80}
          height={80}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-3 sm:mb-4 object-cover"
        />
        {testimonial.rating > 0 && (
          <div className="flex items-center gap-0.5 text-yellow-500 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 sm:h-5 sm:w-5 ${
                  i < testimonial.rating
                    ? "fill-current"
                    : "text-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        )}
        <blockquote className="text-sm sm:text-base italic text-foreground/80 mb-3 sm:mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(`"${testimonial.quote}"`) }} />
        <p className="font-normal text-foreground text-sm sm:text-base">
          {testimonial.name}
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground">
          {testimonial.title}
        </p>
      </CardContent>
    </Card>
  );
}

function V1TestimonialsCarousel({
  testimonials,
  heading,
}: {
  testimonials: Testimonial[];
  heading: SectionHeading;
}) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          {/* <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Patient Reviews
          </p> */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary font-headline" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>

        <Carousel
          opts={{
            align: testimonials.length <= 3 ? "center" : "start",
            loop: testimonials.length > 3,
          }}
          className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto mt-8 sm:mt-10 md:mt-12"
        >
          <CarouselContent
            className={`${
              testimonials.length <= 3 ? "justify-center" : ""
            } -ml-2 sm:-ml-4`}
          >
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <div className="h-full">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 sm:-left-12" />
          <CarouselNext className="right-0 sm:-right-12" />
        </Carousel>
      </div>
    </section>
  );
}

function V4TestimonialsCarousel({
  testimonials,
  heading,
}: {
  testimonials: Testimonial[];
  heading: SectionHeading;
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Patient Reviews
          </p> */}
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-primary mb-4" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>

        <Carousel
          opts={{
            align: testimonials.length <= 3 ? "center" : "start",
            loop: testimonials.length > 3,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent
            className={`${
              testimonials.length <= 3 ? "justify-center" : ""
            } -ml-4`}
          >
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="pl-4 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <div className="h-full">
                  <TestimonialCard testimonial={testimonial} variant="v4" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 sm:-left-12" />
          <CarouselNext className="right-2 sm:-right-12" />
        </Carousel>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-card border rounded-lg p-4">
            <div className="text-center">
              <div className="text-xl font-bold text-primary">
                {testimonials.length}
              </div>
              <div className="text-xs text-muted-foreground">
                Happy Patients
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const { variant } = useVariant();
  const [heading, setHeading] = useState<SectionHeading | null>(null);
  const [mounted, setMounted] = useState(false);
  const safeTestimonials = Array.isArray(testimonials) ? testimonials : [];

  useEffect(() => {
    setMounted(true);
    async function fetchHeading() {
      const headingData = await getTestimonialsHeader();
      setHeading(headingData.data);
    }
    fetchHeading();
  }, []);

  if (!mounted || !heading || heading.isEnable === false || safeTestimonials.length === 0) {
    return null;
  }

  switch (variant) {
    case "v4":
      return (
        <V4TestimonialsCarousel testimonials={safeTestimonials} heading={heading} />
      );
    default:
      return (
        <V1TestimonialsCarousel testimonials={safeTestimonials} heading={heading} />
      );
  }
}
