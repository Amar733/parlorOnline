
"use client"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useVariant } from "../variant-provider";
import { useEffect, useState } from "react";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { BookAppointmentModal } from "@/components/book-appointment-modal";
import { trackEvent } from "@/lib/gtm";

export function Hero() {
  const { variant } = useVariant();
  const [mounted, setMounted] = useState(false);
  const { isOpen, openModal, closeModal } = useBookAppointment();

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const V1Hero = () => (
     <section className="relative h-[70vh] md:h-[80vh] w-full flex items-center justify-center text-center bg-background">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="Clean and modern clinic interior"
          data-ai-hint="modern clinic"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-background/40 dark:bg-background/60" />
      </div>

      <div className="relative z-10 container mx-auto max-w-4xl px-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
          Transforming Skin Health
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/90">
          Your Trusted Skin & Healthcare Polyclinic. Discover comprehensive consultation by expert Dermatologists & Healthcare Professionals.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button size="lg" onClick={() => { trackEvent.buttonClick('Book an Appointment', 'hero_primary_v1'); openModal(); }}>
            Book an Appointment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button asChild variant="outline" size="lg" className="text-foreground">
            <Link href="/service" onClick={() => trackEvent.buttonClick('Explore Services', 'hero_secondary_v1')}>
              Explore Services <span aria-hidden="true">→</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );

  const V2Hero = () => (
    <section className="bg-secondary/50 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 items-center gap-8 sm:gap-10 md:gap-12">
                <div className="space-y-4 sm:space-y-6 text-center md:text-left">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-headline text-primary leading-tight">
                        Transforming Skin Health
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                        Your Trusted Skin & Healthcare Polyclinic. Discover comprehensive consultation by expert Dermatologists & Healthcare Professionals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                        <Button size="lg" onClick={() => { trackEvent.buttonClick('Book an Appointment', 'hero_primary_v2'); openModal(); }} className="w-full sm:w-auto">
                            Book an Appointment
                        </Button>
                        <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
                            <Link href="/service" onClick={() => trackEvent.buttonClick('Explore Services', 'hero_secondary_v2')}>Explore Services</Link>
                        </Button>
                    </div>
                </div>
                <div className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem] order-first md:order-last">
                     <Image
                        src="https://picsum.photos/800/600"
                        alt="Doctor consulting a patient"
                        data-ai-hint="doctor with patient"
                        fill
                        className="object-cover rounded-2xl shadow-lg"
                    />
                </div>
            </div>
        </div>
    </section>
  );

  const V3Hero = () => (
     <section className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-screen">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/1920/1280"
          alt="Serene clinic waiting area"
          data-ai-hint="modern clinic"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white font-headline leading-tight">
              Transforming Skin Health
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed">
                Your Trusted Skin & Healthcare Polyclinic. Discover comprehensive consultation by expert Dermatologists & Healthcare Professionals.
            </p>
            <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-x-4 sm:gap-y-4">
              <Button size="lg" variant="secondary" onClick={() => { trackEvent.buttonClick('Book an Appointment', 'hero_primary_v3'); openModal(); }} className="w-full sm:w-auto">
                Book an Appointment
              </Button>
              <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto text-white hover:bg-white/10 hover:text-white">
                <Link href="/service" onClick={() => trackEvent.buttonClick('Explore Services', 'hero_secondary_v3')}>
                  Explore Services <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const V4Hero = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    
    useEffect(() => {
      const timer = setInterval(() => setCurrentTime(new Date()), 1000);
      return () => clearInterval(timer);
    }, []);

    return (
      <section className="bg-gradient-to-br from-background via-secondary/20 to-primary/10 py-16 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Available Today - {currentTime.toLocaleDateString('en-US', { weekday: 'long' })}</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-foreground leading-tight">
                Advanced Skin & Healthcare
                <span className="text-primary block">Solutions</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Experience cutting-edge dermatology and healthcare services with our expert team. Book your consultation today and transform your skin health journey.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
                <div className="bg-card border rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                  <div className="text-sm text-muted-foreground">Current Time</div>
                </div>
                <div className="bg-card border rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Emergency Care</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" onClick={() => { trackEvent.buttonClick('Schedule Consultation', 'hero_primary_v4'); openModal(); }} className="w-full sm:w-auto">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                  <Link href="/service" onClick={() => trackEvent.buttonClick('View Services', 'hero_secondary_v4')}>
                    View Services
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative h-80 sm:h-96 md:h-[28rem] rounded-2xl overflow-hidden">
                <Image
                  src="https://picsum.photos/600/700"
                  alt="Modern clinic consultation room"
                  data-ai-hint="modern medical consultation"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-card border shadow-lg rounded-xl p-4 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">Dr</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Expert Care Available</div>
                    <div className="text-xs text-muted-foreground">Book your appointment now</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  if (!mounted) {
    return <V1Hero />;
  }

  // Render the appropriate hero based on the variant
  return (
    <>
      {(() => {
        switch (variant) {
          case "v2":
            return <V2Hero />;
          case "v3":
            return <V3Hero />;
          case "v4":
            return <V4Hero />;
          default:
            return <V1Hero />;
        }
      })()}
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}
