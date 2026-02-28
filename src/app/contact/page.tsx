import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import ContactPageClient from "./page-client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('contact');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function ContactPage() {
  return <ContactPageClient />;
}
