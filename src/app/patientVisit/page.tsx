
"use client";

import { useEffect, useState } from "react";
import { AppointmentForm } from "@/components/patientVisit-form";
import { getContactInfo } from "@/lib/api";
import { useVariant } from "@/components/variant-provider";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type ContactInfo = Awaited<ReturnType<typeof getContactInfo>>['data'];

function V1AppointmentsPage({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <div className="container mx-auto max-w-7xl py-12 md:py-24 px-4">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Ready to Get Started?
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Schedule your consultation with our experienced specialists today. We're here to help you achieve your health and wellness goals.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-12">
        <AppointmentForm />
        <Card className="overflow-hidden shadow-lg">
           <iframe
              src={contactInfo.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '600px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            ></iframe>
        </Card>
      </div>
    </div>
  );
}

function V2AppointmentsPage({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <div className="bg-secondary/20 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12 md:mb-16">
                 <h1 className="text-4xl font-bold font-headline text-primary sm:text-5xl">Book Your Appointment</h1>
                 <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Fill out the form below to schedule your visit. Our team will contact you to confirm the details. We look forward to seeing you.
                </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-start">
                <Card className="overflow-hidden shadow-2xl rounded-2xl">
                    <iframe
                        src={contactInfo.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: '600px' }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Clinic Location"
                    ></iframe>
                </Card>
                <AppointmentForm />
            </div>
        </div>
    </div>
  );
}


function V3AppointmentsPage({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
     <div className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto max-w-5xl px-4">
             <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">Schedule a Visit</h1>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    We're here to help you on your journey to better health. Use the form below to request an appointment at your convenience.
                </p>
            </div>
            <Card className="overflow-hidden shadow-2xl rounded-2xl mb-16">
                 <iframe
                    src={contactInfo.mapUrl}
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                ></iframe>
            </Card>
            <AppointmentForm />
        </div>
    </div>
  );
}


function AppointmentsPageSkeleton() {
    return (
        <div className="container mx-auto max-w-7xl py-12 md:py-24 px-4">
            <div className="text-center mb-12">
                <Skeleton className="h-12 w-2/3 mx-auto" />
                <Skeleton className="h-6 w-full max-w-3xl mt-4 mx-auto" />
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                     <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
                <Skeleton className="h-[600px] w-full rounded-lg" />
            </div>
        </div>
    )
}


export default function AppointmentsPage() {
  const { variant } = useVariant();
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const infoData = await getContactInfo();
      setContactInfo(infoData.data);
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || !contactInfo) {
    return <AppointmentsPageSkeleton />;
  }
  
  switch (variant) {
    case 'v2':
      return <V2AppointmentsPage contactInfo={contactInfo} />;
    case 'v3':
      return <V3AppointmentsPage contactInfo={contactInfo} />;
    default:
      return <V1AppointmentsPage contactInfo={contactInfo} />;
  }
}
