import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import ServicePageClient from "./page-client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('service');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function ServicePage() {
  return <ServicePageClient />;
}
