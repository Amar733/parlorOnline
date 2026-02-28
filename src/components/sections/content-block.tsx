
"use client"

import { useState, useEffect } from "react";
import type { TextContent, HomepageAbout } from "@/lib/types";
import { buildImageUrl } from "@/utils/buildImageUrl";
import Image from "next/image";
import { useVariant } from "../variant-provider";
import { CheckCircle, Award, Users, Clock } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { BookAppointmentModal } from "../book-appointment-modal";
import { ActionButton } from "@/components/action-button";
import { getAboutDetails } from "@/lib/api";
import { sanitizeHtml } from "@/lib/sanitize";

type AboutDetails = { vision: string; overview: string };

function V1ContentBlock({ content }: { content: HomepageAbout }) {
  if (!content) return null;
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 text-center md:text-left">
              <p className="text-sm sm:text-base font-semibold text-primary mb-2" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.subtitle) }} />
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.title) }} />
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.description) }} />
              <ul className="space-y-3 sm:space-y-4 text-muted-foreground">
                {content.features?.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 justify-start text-left">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <ActionButton button={content.primaryButton} className="w-full sm:w-auto" />
                <ActionButton button={content.secondaryButton} variant="outline" className="w-full sm:w-auto" />
              </div>
            </div>
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl order-first md:order-last">
              <Image
                src={buildImageUrl(content.image1)}
                alt={content.title}
                data-ai-hint="modern clinic interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}


function V2ContentBlock({ content }: { content: HomepageAbout }) {
  if (!content) return null;
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] w-full">
              <Image
                src={buildImageUrl(content.image1)}
                alt={content.title}
                data-ai-hint="doctor with patient"
                fill
                className="object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="text-center lg:text-left">
              <p className="text-sm sm:text-base font-semibold text-primary mb-2" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.subtitle) }} />
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-headline text-primary mb-3 sm:mb-4 leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.title) }} />
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.description) }} />
              <ul className="space-y-3 sm:space-y-4 mb-6">
                {content.features?.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground justify-start text-left">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0 mt-1" />
                    <span className="text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <ActionButton button={content.primaryButton} className="w-full sm:w-auto" />
                <ActionButton button={content.secondaryButton} variant="outline" className="w-full sm:w-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V3ContentBlock({ content }: { content: HomepageAbout }) {
  if (!content) return null;
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <p className="text-sm sm:text-base font-semibold text-primary" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.subtitle) }} />
                <span className="text-xs sm:text-sm bg-primary/10 text-primary px-2 py-1 rounded-full" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.experience_years) }} />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.title) }} />
              <div className="w-16 sm:w-20 md:w-24 h-1 sm:h-1.5 bg-primary mx-auto lg:mx-0" />
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.description) }} />
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <ActionButton button={content.primaryButton} className="w-full sm:w-auto" />
                <ActionButton button={content.secondaryButton} variant="outline" className="w-full sm:w-auto" />
              </div>
            </div>
            <div className="lg:col-span-7 relative h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] order-first lg:order-last">
              <Image
                src={buildImageUrl(content.image1)}
                alt={content.title}
                data-ai-hint="doctor consulting patient"
                fill
                className="rounded-2xl sm:rounded-3xl object-cover shadow-xl"
              />
              <Image
                src={buildImageUrl(content.image2)}
                alt={content.title}
                data-ai-hint="modern clinic"
                width={200}
                height={240}
                className="sm:w-[250px] sm:h-[300px] rounded-2xl sm:rounded-3xl object-cover shadow-2xl absolute -bottom-6 sm:-bottom-12 -right-6 sm:-right-12 border-4 sm:border-8 border-background hidden md:block"
              />
            </div>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V4ContentBlock({ content, aboutDetails }: { content: HomepageAbout; aboutDetails?: AboutDetails | null }) {
  if (!content) return null;
  const { isOpen, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/10 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Award className="h-4 w-4" />
                  <span dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.subtitle) }} />
                </div>

                <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.title) }} />

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(aboutDetails?.overview || content.description) }} />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Card className="p-4 text-center border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-lg font-bold text-primary">{content.experience_years}</div>
                  <div className="text-xs text-muted-foreground">Experience</div>
                </Card>
                {content.features?.slice(1, 3).map((feature, index) => (
                  <Card key={index} className="p-4 text-center border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                    {index === 0 ? <Award className="h-8 w-8 text-primary mx-auto mb-2" /> : <Clock className="h-8 w-8 text-primary mx-auto mb-2" />}
                    <div className="text-lg font-bold text-primary">{feature.split(' ')[0]}</div>
                    <div className="text-xs text-muted-foreground">{feature.split(' ').slice(1).join(' ')}</div>
                  </Card>
                )) || (
                    <>
                      <Card className="p-4 text-center border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                        <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-lg font-bold text-primary">Expert</div>
                        <div className="text-xs text-muted-foreground">Care Team</div>
                      </Card>
                      <Card className="p-4 text-center border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                        <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-lg font-bold text-primary">24/7</div>
                        <div className="text-xs text-muted-foreground">Support</div>
                      </Card>
                    </>
                  )}
              </div>
              <div className="flex flex-wrap gap-3">
                <ActionButton button={content.primaryButton} className="w-full sm:w-auto" />
                <ActionButton button={content.secondaryButton} variant="outline" className="w-full sm:w-auto" />
              </div>
            </div>

            <div className="relative">
              <div className="relative h-96 md:h-[28rem] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={buildImageUrl(content.image1)}
                  alt={content.title}
                  data-ai-hint="modern clinic consultation"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {aboutDetails && (
                <div className="absolute -bottom-6 -left-6 bg-card border shadow-xl rounded-xl p-6 max-w-xs">
                  <h3 className="font-bold text-sm mb-2">Our Vision</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {aboutDetails.vision.substring(0, 100)}...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}


export function ContentBlock({ content }: { content: HomepageAbout }) {
  const { variant } = useVariant();
  const [mounted, setMounted] = useState(false);
  const [aboutDetails, setAboutDetails] = useState<AboutDetails | null>(null);

  useEffect(() => {
    setMounted(true);

    // Fetch about details for V4 variant
    if (variant === 'v4') {
      async function fetchAboutDetails() {
        try {
          const data = await getAboutDetails();
          setAboutDetails(data.data);
        } catch (error) {
          console.error('Failed to fetch about details:', error);
        }
      }
      fetchAboutDetails();
    }
  }, [variant]);

  if (!mounted || !content || !variant) {
    return null;
  }

  switch (variant) {
    case 'v2':
      return <V2ContentBlock content={content} />;
    case 'v3':
      return <V3ContentBlock content={content} />;
    case 'v4':
      return <V4ContentBlock content={content} aboutDetails={aboutDetails} />;
    default:
      return <V1ContentBlock content={content} />;
  }
}
