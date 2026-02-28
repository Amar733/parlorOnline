"use client";

import { useEffect, useState } from "react";
import { getContactInfo, getTopbarData } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { useVariant } from "@/components/variant-provider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { HomeBookingForm } from "@/components/sections/home-booking-form";

type ContactInfo = {
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
};

function V1HomeContact({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <div className="bg-background py-8 sm:py-12 md:py-16 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Contact Us
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight">
            Get in Touch
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start your journey? Contact us today or book an appointment.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
          <div className="space-y-6">
            <HomeBookingForm />
          </div>
          
          <Card className="overflow-hidden shadow-lg">
            <iframe
              src={contactInfo.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              className="sm:min-h-[500px]"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

function V4HomeContact({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <div className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/10 to-primary/5">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Contact Us
          </p>
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Book your appointment or find us on the map.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <HomeBookingForm />
          </div>
          
          <Card className="border-0 shadow-xl bg-card/80 backdrop-blur-sm overflow-hidden">
            <iframe
              src={contactInfo.mapUrl}
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

function HomeContactSkeleton() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <Skeleton className="h-12 w-2/3 mx-auto" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto mt-4" />
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    </div>
  );
}

export function HomeContact() {
  const { variant } = useVariant();
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const topbarData = await getTopbarData();
      const infoData = await getContactInfo();
      
      const contactData = {
        address: infoData.data.address,
        phone: infoData.data.phones?.[0]?.number || '',
        email: infoData.data.emails?.[0]?.email || '',
        mapUrl: topbarData.data?.mapUrl || ''
      };
      
      setContactInfo(contactData);
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || !contactInfo) {
    return <HomeContactSkeleton />;
  }

  switch (variant) {
    case 'v4':
      return <V4HomeContact contactInfo={contactInfo} />;
    default:
      return <V1HomeContact contactInfo={contactInfo} />;
  }
}