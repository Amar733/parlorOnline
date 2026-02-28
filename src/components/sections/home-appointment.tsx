"use client";

import { useVariant } from "../variant-provider";
import { useEffect, useState } from "react";
import { ActionButton } from "../action-button";
import { ArrowRight, Phone, Clock, Calendar, CheckCircle } from "lucide-react";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { BookAppointmentModal } from "@/components/book-appointment-modal";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import type { SectionHeading } from "@/lib/types";
import { getSectionHeading } from "@/lib/api";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { BASE_URL } from "@/lib/config";
import { sanitizeHtml } from "@/lib/sanitize";

type AppointmentData = {
  title: string;
  subtitle: string;
  buttonText?: string;
  secondaryButtonText?: string;
  image?: string;
  enabled: boolean;
};
import { Skeleton } from "../ui/skeleton";

function V1HomeAppointment({ data }: { data: AppointmentData }) {
  const { isOpen, openModal, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6">
          <Card className="bg-secondary/40 border-primary/20">
            <CardContent className="p-6 sm:p-8 md:p-10 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.title || "Ready to Start Your Journey?") }} />
              <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.subtitle || "Schedule a consultation with our experts today.") }} />
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
                {data?.buttonText && data.buttonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.buttonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                )}
                {data?.secondaryButtonText && data.secondaryButtonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.secondaryButtonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V2HomeAppointment({ data }: { data: AppointmentData }) {
  const { isOpen, openModal, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center bg-secondary/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-headline text-primary leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.title || "Ready to Start Your Journey?") }} />
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.subtitle || "Schedule a consultation with our experts today.") }} />
              {data?.buttonText && data.buttonText.trim() && (
                <ActionButton
                  button={{
                    enabled: true,
                    buttonText: data.buttonText,
                    chooseModuleToOpen: "appointment"
                  }}
                  size="lg"
                  className="w-full sm:w-auto"
                />
              )}
            </div>
            <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl order-first lg:order-last">
              <Image
                src={
                  data?.image && data.image.trim()
                    ? buildImageUrl(data.image)
                    : "https://media.istockphoto.com/id/1437830105/photo/cropped-shot-of-a-female-nurse-hold-her-senior-patients-hand-giving-support-doctor-helping.jpg?s=612x612&w=0&k=20&c=oKR-00at4oXr4tY5IxzqsswaLaaPsPRkdw2MJbYHWgA="
                }
                alt="Appointment booking"
                data-ai-hint="doctor patient hand"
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

function V3HomeAppointment({ data }: { data: AppointmentData }) {
  const { isOpen, openModal, closeModal } = useBookAppointment();

  return (
    <>
      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative isolate overflow-hidden bg-primary/90 px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-12 md:py-16 lg:py-24 text-center shadow-2xl rounded-2xl sm:rounded-3xl">
            <div className="relative z-10">
              <h2 className="mx-auto max-w-2xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-primary-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.title || "Ready to Start Your Journey?") }} />
              <p className="mx-auto mt-4 sm:mt-6 max-w-xl text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-primary-foreground/80" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.subtitle || "Schedule a consultation with our experts today.") }} />
              <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-x-6 sm:gap-y-4">
                {data?.buttonText && data.buttonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.buttonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                )}
                {data?.secondaryButtonText && data.secondaryButtonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.secondaryButtonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto text-primary-foreground hover:bg-white/10"
                  />
                )}
              </div>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[32rem] sm:h-[48rem] md:h-[64rem] w-[32rem] sm:w-[48rem] md:w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
              aria-hidden="true"
            >
              <circle
                cx={512}
                cy={512}
                r={512}
                fill="url(#8d958450-c69f-4251-94bc-4e091a323369)"
                fillOpacity="0.7"
              />
              <defs>
                <radialGradient id="8d958450-c69f-4251-94bc-4e091a323369">
                  <stop stopColor="hsl(var(--secondary))" />
                  <stop offset={1} stopColor="hsl(var(--primary))" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

function V4HomeAppointment({ data }: { data: AppointmentData }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { isOpen, openModal, closeModal } = useBookAppointment();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Book Today - Available{" "}
                    {currentTime.toLocaleDateString("en-US", {
                      weekday: "long",
                    })}
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.title || "Ready to Start Your Journey?") }} />

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.subtitle || "Schedule a consultation with our experts today.") }} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card border rounded-xl p-4 text-center">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-xl font-bold text-primary">
                    {currentTime.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Current Time
                  </div>
                </div>
                <div className="bg-card border rounded-xl p-4 text-center">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <div className="text-xl font-bold text-green-500">Open</div>
                  <div className="text-sm text-muted-foreground">
                    Available Now
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {data?.buttonText && data.buttonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.buttonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                )}
                {data?.secondaryButtonText && data.secondaryButtonText.trim() && (
                  <ActionButton
                    button={{
                      enabled: true,
                      buttonText: data.secondaryButtonText,
                      chooseModuleToOpen: "appointment"
                    }}
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                )}
              </div>
            </div>

            <div className="relative">
              <div className="relative h-96 md:h-[28rem] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={
                    data?.image && data.image.trim()
                      ? buildImageUrl(data.image)
                      : "https://media.istockphoto.com/id/1437830105/photo/cropped-shot-of-a-female-nurse-hold-her-senior-patients-hand-giving-support-doctor-helping.jpg?s=612x612&w=0&k=20&c=oKR-00at4oXr4tY5IxzqsswaLaaPsPRkdw2MJbYHWgA="
                  }
                  alt="Healthcare professional with patient"
                  data-ai-hint="doctor patient consultation"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-card border shadow-xl rounded-xl p-6 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Next Available</div>
                    <div className="text-xs text-muted-foreground">
                      {currentTime.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      - Today
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-card border shadow-xl rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">24/7 Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}

export function HomeAppointment() {
  const { variant } = useVariant();
  const [mounted, setMounted] = useState(false);
  const [appointmentData, setAppointmentData] =
    useState<AppointmentData | null>(null);

  useEffect(() => {
    setMounted(true);
    async function fetchData() {
      try {
        const response = await fetch(
          `${BASE_URL}/api/cms/home/appointment`
        );
        const data = await response.json();
        setAppointmentData(data.data);
      } catch (error) {
        console.error("Failed to fetch appointment data:", error);
        // Fallback data
        setAppointmentData({
          title: "Ready to Start Your Journey?",
          subtitle: "Schedule a consultation with our experts today.",
          buttonText: "Schedule Your Visit",
          secondaryButtonText: "Call Us Now",
          enabled: true,
        });
      }
    }
    fetchData();
  }, []);

  if (!mounted || !appointmentData || appointmentData.enabled === false) {
    return null;
  }

  switch (variant) {
    case "v2":
      return <V2HomeAppointment data={appointmentData} />;
    case "v3":
      return <V3HomeAppointment data={appointmentData} />;
    case "v4":
      return <V4HomeAppointment data={appointmentData} />;
    default:
      return <V1HomeAppointment data={appointmentData} />;
  }
}
