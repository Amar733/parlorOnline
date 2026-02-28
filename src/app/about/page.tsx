import type { Metadata } from "next";
import { getNewAbout } from "@/lib/api";
import { getPageSEO } from "@/lib/seo";
import AboutPageClient from "./page-client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('about');

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default async function AboutPage() {
  const pageData = await getNewAbout();
  console.log("About Page Data:", pageData); // Debugging log
  const schemaMarkup = pageData?.data?.seo?.schemaMarkup;

  return (
    <>
      {schemaMarkup && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaMarkup }}
        />
      )}
      <AboutPageClient initialData={pageData?.data} />
    </>
  );
}
