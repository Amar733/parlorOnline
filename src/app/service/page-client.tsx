"use client";

import { useEffect, useState } from "react";
import { getServices } from "@/lib/api";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";

function ServicesPageSkeleton() {
  return (
    <div className="container mx-auto py-12 md:py-24 px-4">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <Skeleton className="h-12 w-2/3 mx-auto" />
        <Skeleton className="h-6 w-full mt-4 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-64 w-full" />
        ))}
      </div>
    </div>
  );
}

export default function ServicePageClient() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const servicesData = await getServices();
       
        const servicesList = servicesData.data?.services || servicesData.data || [];
        setServices(servicesList);
      } catch (error) {
        console.error("Failed to fetch services:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <ServicesPageSkeleton />;
  }

  return <ServicesOverview services={services} />;
}