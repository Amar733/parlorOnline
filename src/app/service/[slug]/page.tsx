"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getServiceBySlug } from "@/lib/api";
import { ServiceDetails } from "@/components/sections/service-details";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";
import { notFound } from "next/navigation";
import Head from "next/head";

function ServiceDetailsSkeleton() {
  return (
    <div className="container mx-auto py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between mb-8">
            <Skeleton className="h-10 w-32" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-start">
           {/* Image Skeleton */}
           <Skeleton className="aspect-[4/3] w-full rounded-3xl" />
           
           {/* Content Skeleton */}
           <div className="space-y-6">
              <Skeleton className="h-6 w-32 rounded-full" />
              <Skeleton className="h-12 w-3/4" />
              <div className="space-y-3">
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-2/3" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                 <Skeleton className="h-16 rounded-lg" />
                 <Skeleton className="h-16 rounded-lg" />
                 <Skeleton className="h-16 rounded-lg" />
                 <Skeleton className="h-16 rounded-lg" />
              </div>
              <Skeleton className="h-14 w-48 rounded-xl mt-4" />
           </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
               <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
            <div className="lg:col-span-4">
               <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchService() {
      try {
        const serviceData = await getServiceBySlug(slug);
        if (!serviceData.data) {
          notFound();
        }
        setService(serviceData.data);
      } catch (error) {
        console.error("Failed to fetch service:", error);
        notFound();
      } finally {
        setLoading(false);
      }
    }
    fetchService();
  }, [slug]);

  if (loading) {
    return <ServiceDetailsSkeleton />;
  }

  if (!service) {
    notFound();
  }

  return (
    <>
      <Head>
        <title>{service.meta_title}</title>
        <meta name="description" content={service.meta_description} />
        <meta name="keywords" content={service.keywords.join(", ")} />
      </Head>
      <ServiceDetails service={service} />
    </>
  );
}