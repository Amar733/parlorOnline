import { Metadata } from 'next';
import { getPageSEO } from '@/lib/seo';
import TeamPageClient from './page-client';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('team');
  
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    other: {
      'schema:markup': seo.schemaMarkup || ''
    }
  };
}

export default function TeamPage() {
  return <TeamPageClient />;
}
