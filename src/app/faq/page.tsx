import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import FaqPageClient from "./page-client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('faq');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function FaqPage() {
  return <FaqPageClient />;
}
