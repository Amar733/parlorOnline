"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { CheckCircle2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { API_BASE_URL } from "@/lib/config";
import { Skeleton } from "@/components/ui/skeleton";
import { ActionButton } from "@/components/action-button";
import { buildImageUrl } from "@/utils/buildImageUrl";

interface FeaturesPageData {
  page: string;
  section: string;
  data: {
    isEnable: boolean;
    hero: {
      heading: { html: string };
      subheading: { html: string };
      cta: {
        primary: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
        secondary: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
        tertiary?: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
      };
    };
    challenges: Array<{
      id: string;
      enabled: boolean;
      title: string;
      description: string;
      image: string;
    }>;
    framework: Array<{
      id: string;
      enabled: boolean;
      phase: string;
      tagline: string;
      youtubeUrl?: string;
      features: Array<{
        title: string;
        description: string;
      }>;
      result: string;
    }>;
    challengesSection?: {
      heading: { html: string };
      subheading: { html: string };
    };
    frameworkSection?: {
      heading: { html: string };
      subheading: { html: string };
    };
    seo?: {
      title: string;
      description: string;
      keywords: string[];
      slug: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

function FeaturesPageSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/20 to-background">
      <Skeleton className="h-[60vh] w-full" />
      <div className="container mx-auto px-4 py-16">
        <Skeleton className="h-12 w-3/4 mx-auto mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-96 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Click2CurePage() {
  const [pageData, setPageData] = useState<FeaturesPageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${API_BASE_URL}/home/featuresPage`);
        if (!response.ok) throw new Error("Failed to fetch features page data");
        const data = await response.json();
        setPageData(data);
      } catch (error) {
        console.error("Failed to fetch features page data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <FeaturesPageSkeleton />;
  }

  // if (!pageData || !pageData.data.isEnable) {
  //   return null;
  // }

  // Extract data for rendering
  const { hero, challenges, framework, challengesSection, frameworkSection } = pageData.data;

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/20 to-background">
      {/* Hero Section */}
      {pageData.data.isEnable && (
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white py-20 md:py-28">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto">
              {/* Main Heading - Supports HTML from backend */}
              <h1
                className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                dangerouslySetInnerHTML={{ __html: hero.heading.html }}
              />

              {/* Subheading */}
              <div className="max-w-3xl mx-auto mb-10">
                <p
                  className="text-center text-lg md:text-xl lg:text-2xl mb-8 text-primary-foreground/95 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: hero.subheading.html }}
                />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <ActionButton
                  button={{
                    enabled: hero.cta.primary.enabled,
                    buttonText: hero.cta.primary.text,
                    chooseModuleToOpen: hero.cta.primary.chooseModuleToOpen || 'appointment'
                  }}
                  variant="default"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 py-6 h-auto shadow-2xl hover:shadow-accent/50 transition-all duration-300 font-semibold"
                />
                <ActionButton
                  button={{
                    enabled: hero.cta.secondary.enabled,
                    buttonText: hero.cta.secondary.text,
                    chooseModuleToOpen: hero.cta.secondary.chooseModuleToOpen || 'email'
                  }}
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white text-base px-8 py-6 h-auto transition-all duration-300 font-semibold"
                />
                {hero.cta.tertiary?.enabled && (
                  <ActionButton
                    button={{
                      enabled: hero.cta.tertiary.enabled,
                      buttonText: hero.cta.tertiary.text,
                      chooseModuleToOpen: hero.cta.tertiary.chooseModuleToOpen || 'call'
                    }}
                    variant="outline"
                    size="lg"
                    className="text-white hover:bg-white/20 text-base px-8 py-6 h-auto transition-all duration-300 font-semibold underline underline-offset-4"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenges Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3"
              dangerouslySetInnerHTML={{ __html: challengesSection?.heading?.html || 'Doctors are Facing These <span class="text-primary">Challenges</span>' }}
            />
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-3"></div>
            <p
              className="text-muted-foreground text-base max-w-2xl mx-auto"
              dangerouslySetInnerHTML={{ __html: challengesSection?.subheading?.html || 'We understand the unique struggles healthcare professionals face in the digital landscape' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.filter(c => c.enabled).map((challenge) => (
              <Card key={challenge.id} className="group border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl overflow-hidden p-0 relative hover:-translate-y-2">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={buildImageUrl(challenge.image)}
                    alt={challenge.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-bold text-white">{challenge.title}</h3>
                  </div>
                </div>

                <CardContent className="pt-4 pb-5 px-4">
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed">
                    {challenge.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3"
              dangerouslySetInnerHTML={{ __html: frameworkSection?.heading?.html || 'Our <span class="text-primary">3-Phase Growth</span> Framework' }}
            />
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-3"></div>
            <p
              className="text-muted-foreground text-base max-w-2xl mx-auto"
              dangerouslySetInnerHTML={{ __html: frameworkSection?.subheading?.html || 'A systematic approach to building your digital presence and attracting more patients' }}
            />
          </div>

          <div className="space-y-12">
            {framework.filter(f => f.enabled).map((step, index) => (
              <Card key={step.id} className="border-2 hover:border-primary/30 transition-all duration-300 overflow-hidden">
                <div className={`grid ${step.youtubeUrl ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-0`}>
                  <div className={`p-6 md:p-8 ${step.youtubeUrl && index % 2 === 0 ? 'md:order-1' : step.youtubeUrl && index % 2 !== 0 ? 'md:order-2' : ''} bg-gradient-to-br from-primary/5 to-accent/5`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground">{step.phase}</h3>
                      </div>
                    </div>
                    <p className="text-base text-primary font-semibold mb-5">{step.tagline}</p>

                    <div className="space-y-3">
                      {step.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex gap-3 group">
                          <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-4 bg-accent/10 border-l-4 border-accent rounded-r-lg">
                      <p className="text-sm font-semibold text-foreground flex items-start gap-2">
                        <Sparkles className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span><strong>Result:</strong> {step.result}</span>
                      </p>
                    </div>
                  </div>

                  {step.youtubeUrl && (
                    <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} bg-muted/50 flex items-center justify-center p-8 md:p-10`}>
                      <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
                        <iframe
                          width="100%"
                          height="100%"
                          src={step.youtubeUrl.replace('youtu.be/', 'www.youtube.com/embed/').split('?')[0]}
                          title={`${step.phase} Walkthrough`}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
