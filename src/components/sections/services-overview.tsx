
"use client";

import { useState, useEffect } from "react";
import type { Service, ServicesHeader } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { useVariant } from "../variant-provider";
import { getServicesHeader } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import { buildImageUrl } from "@/utils/buildImageUrl";
import Image from "next/image";
import { sanitizeHtml } from "@/lib/sanitize";

function V1ServicesOverview({ services, heading }: { services: Service[], heading: ServicesHeader }) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.headtitle) }} />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
          {services.map((service) => (
            <Card key={service.id} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full rounded-2xl border-0 shadow-md bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-2 sm:pb-4 p-4">
                <div className="relative h-[12rem] sm:h-[12rem] mb-2 sm:mb-4 overflow-hidden shadow-lg rounded-2xl">
                  <Image
                    src={buildImageUrl(service.image)}
                    alt={service.alt_text || service.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105 rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
                <CardTitle className="text-base sm:text-xl leading-tight text-left font-normal" dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.title) }} />
              </CardHeader>
              <CardContent className="flex-grow pt-0 flex flex-col p-4">
                <CardDescription className="text-sm sm:text-base leading-relaxed text-left mb-3 sm:mb-4 flex-grow text-foreground/80" dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.short_description) }} />
                {service.secondaryButton?.enabled && (
                  <Button asChild variant="outline" size="sm" className="w-full rounded-lg border-2 hover:bg-primary/5 transition-all duration-300">
                    <Link href={`/service/${service.slug}`}>
                      {service.secondaryButton.buttonText}
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        {/* <div className="mt-8 sm:mt-10 md:mt-12 text-center">
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/service">
                    View All Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div> */}
      </div>
    </section>
  );
}

function V4ServicesOverview({ services, heading }: { services: Service[], heading: ServicesHeader }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.headtitle) }} />
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground mb-4" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {services.map((service, index) => (
            <Card key={service.id} className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-md rounded-2xl">
              <div className="absolute top-3 right-3 bg-gradient-to-r from-primary/20 to-primary/10 text-primary px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                #{String(index + 1).padStart(2, '0')}
              </div>
              <CardHeader className="pb-3 p-4">
                <div className="relative h-[12rem] sm:h-[12rem] mb-3 overflow-hidden shadow-xl rounded-2xl">
                  <Image
                    src={buildImageUrl(service.image)}
                    alt={service.alt_text || service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
                <CardTitle className="text-lg sm:text-xl font-normal text-left group-hover:text-primary transition-colors duration-300" dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.title) }} />
              </CardHeader>
              <CardContent className="pt-0 flex flex-col p-4">
                <CardDescription className="text-left text-foreground/80 leading-relaxed mb-3 flex-grow text-base" dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.short_description) }} />
                <div className="flex items-center justify-center gap-2 text-xs text-primary/70 mb-3 font-medium">
                  <Calendar className="h-3 w-3" />
                  <span>Book Today</span>
                </div>
                {service.secondaryButton?.enabled && (
                  <Button asChild variant="outline" size="sm" className="w-full rounded-xl border-2 border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 font-medium">
                    <Link href={`/service/${service.slug}`}>
                      {service.secondaryButton.buttonText}
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/service">
              Explore All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview({ services }: { services: Service[] }) {
  const { variant } = useVariant();
  const [heading, setHeading] = useState<ServicesHeader | null>(null);
  const [mounted, setMounted] = useState(false);
  const safeServices = Array.isArray(services) ? services : [];

  useEffect(() => {
    setMounted(true);
    async function fetchHeading() {
      try {
        const headingData = await getServicesHeader();
        setHeading(headingData.data);
      } catch (error) {
        console.error('Failed to fetch services header:', error);
        setHeading({
          headtitle: 'Our Services',
          title: 'What We Offer',
          subtitle: 'Explore our range of professional services',
          isEnable: true
        });
      }
    }
    fetchHeading();
  }, []);

  if (!mounted || safeServices.length === 0) {
    return null;
  }

  if (!heading || heading.isEnable === false) {
    return null;
  }

  switch (variant) {
    case "v4":
      return <V4ServicesOverview services={safeServices} heading={heading} />;
    default:
      return <V1ServicesOverview services={safeServices} heading={heading} />;
  }
}
