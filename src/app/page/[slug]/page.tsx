import { Metadata } from 'next';
import { getPageBySlug, getTopbarData } from '@/lib/api';
import PageClient from './page-client';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = await params;
  const response = await getPageBySlug(slug);
  const pageData = response.data || response;
  const topbarData = await getTopbarData();
  const fallbackSchema = topbarData.data?.seo?.schemaMarkup || '';

  if (pageData?.seo) {
    const { title, description, keywords, schemaMarkup } = pageData.seo;
    return {
      title: title || `${pageData.name} | ClinicPro+`,
      description: description || pageData.content?.substring(0, 160),
      keywords: keywords?.join(', ') || '',
      other: {
        'schema:markup': schemaMarkup || fallbackSchema
      }
    };
  }

  return {
    title: `${pageData?.name || 'Page'} | ClinicPro+`,
    description: pageData?.content?.substring(0, 160) || '',
    other: {
      'schema:markup': fallbackSchema
    }
  };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  return <PageClient slug={slug} />;
}
