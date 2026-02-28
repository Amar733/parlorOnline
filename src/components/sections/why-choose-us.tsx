"use client";

import { useVariant } from "../variant-provider";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import {
  Stethoscope,
  Cpu,
  HeartHandshake,
  Microscope,
  Clock,
  CheckCircle,
} from "lucide-react";
import type { WhyChooseUsHeader, WhyChooseUsItem } from "@/lib/types";
import { getWhyChooseUsHeader, getWhyChooseUsData } from "@/lib/api";
import Image from "next/image";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { Skeleton } from "../ui/skeleton";
import { sanitizeHtml } from "@/lib/sanitize";

function V1WhyChooseUs({
  heading,
  features,
}: {
  heading: WhyChooseUsHeader;
  features: WhyChooseUsItem[];
}) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.id}
              className="text-center shadow-md transition-shadow hover:shadow-xl h-full"
            >
              <CardContent className="p-4 sm:p-6 h-full">
                <div
                  className={`flex sm:flex-col items-center sm:text-center gap-4 sm:gap-0 h-full ${index % 2 === 1 ? "flex-row-reverse" : ""
                    }`}
                >
                  <div className="w-36 h-36 sm:w-16 sm:h-16 flex-shrink-0 sm:mb-3 sm:mb-4 rounded-[5px] overflow-hidden">
                    <Image
                      src={buildImageUrl(feature.icon)}
                      alt={feature.title}
                      width={144}
                      height={144}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 sm:flex-none">
                    <h3 className="text-lg sm:text-xl font-bold mb-2 leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.title) }} />
                    <p className="text-foreground/80 text-sm sm:text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.description) }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function V2WhyChooseUs({
  heading,
  features,
}: {
  heading: WhyChooseUsHeader;
  features: WhyChooseUsItem[];
}) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-headline text-primary leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <Card
                key={`${feature.id}-${index}`}
                className="bg-card shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2 h-full"
              >
                <CardContent className="p-4 sm:p-6 h-full">
                  <div
                    className={`flex sm:flex-col items-center sm:text-center gap-4 sm:gap-0 h-full ${index % 2 === 1 ? "flex-row-reverse" : ""
                      }`}
                  >
                    <div className="w-36 h-36 sm:w-28 sm:h-28 flex-shrink-0 sm:mb-3 sm:mb-4 rounded-[5px] overflow-hidden">
                      <Image
                        src={buildImageUrl(feature.icon)}
                        alt={feature.title}
                        width={144}
                        height={144}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 sm:flex-none">
                      <h3 className="font-normal mb-1 sm:mb-2 text-sm sm:text-base leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.title) }} />
                      <p className="text-sm sm:text-base text-foreground/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.description) }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function V3WhyChooseUs({
  heading,
  features,
}: {
  heading: WhyChooseUsHeader;
  features: WhyChooseUsItem[];
}) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-secondary/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12 lg:mb-16">

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-foreground/80" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-card/50 backdrop-blur-sm border rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-20 w-20 sm:h-20 sm:w-20 rounded-xl bg-primary/10 border">
                    <Image
                      src={buildImageUrl(feature.icon)}
                      alt={feature.title}
                      width={64}
                      height={64}
                      className="h-16 w-16 sm:h-14 sm:w-14 object-contain"
                    />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-base sm:text-lg md:text-xl font-normal leading-6 sm:leading-7 text-foreground mb-2" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.title) }} />
                  <p className="text-sm sm:text-base leading-6 sm:leading-7 text-foreground/80" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.description) }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V4WhyChooseUs({
  heading,
  features,
}: {
  heading: WhyChooseUsHeader;
  features: WhyChooseUsItem[];
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">


            <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.title) }} />

            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading.subtitle) }} />

            <div className="bg-card border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {currentTime.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Current Time - We're Open
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-green-600">
                    Available Now
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.id}
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/80 backdrop-blur-sm"
              >
                <div className="absolute top-3 right-3 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
                <CardContent className="p-6">
                  <div
                    className={`flex sm:flex-col items-center sm:text-center gap-4 sm:gap-0 h-full ${index % 2 === 1 ? "flex-row-reverse" : ""
                      }`}
                  >
                    <div className="w-32 h-32 sm:w-20 sm:h-20 flex-shrink-0 sm:mb-4 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors overflow-hidden">
                      <Image
                        src={buildImageUrl(feature.icon)}
                        alt={feature.title}
                        width={80}
                        height={80}
                        className="w-20 h-20 sm:w-12 sm:h-12 object-contain"
                      />
                    </div>
                    <div className="flex-1 sm:flex-none">
                      <h3 className="text-lg font-normal mb-3 group-hover:text-primary transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.title) }} />
                      <p className="text-sm sm:text-base text-foreground/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.description) }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const { variant } = useVariant();
  const [mounted, setMounted] = useState(false);
  const [heading, setHeading] = useState<WhyChooseUsHeader | null>(null);
  const [features, setFeatures] = useState<WhyChooseUsItem[]>([]);

  useEffect(() => {
    setMounted(true);
    async function fetchData() {
      const [headingData, featuresData] = await Promise.all([
        getWhyChooseUsHeader(),
        getWhyChooseUsData(),
      ]);
      setHeading(headingData.data);
      const safeFeatures = Array.isArray(featuresData.data) ? featuresData.data : [];
      setFeatures(safeFeatures);
    }
    fetchData();
  }, []);

  if (!mounted || !heading || heading.isEnable === false || !features.length) {
    return null;
  }

  switch (variant) {
    case "v2":
      return <V2WhyChooseUs heading={heading} features={features} />;
    case "v3":
      return <V3WhyChooseUs heading={heading} features={features} />;
    case "v4":
      return <V4WhyChooseUs heading={heading} features={features} />;
    default:
      return <V1WhyChooseUs heading={heading} features={features} />;
  }
}
