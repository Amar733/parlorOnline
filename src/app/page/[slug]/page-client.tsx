'use client';

import { useEffect, useState } from 'react';
import { getPageBySlug } from '@/lib/api';
import type { PageData } from '@/lib/types';

export default function PageClient({ slug }: { slug: string }) {
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPage() {
      const response = await getPageBySlug(slug);
      console.log('Page API Response:', response);
      const pageData = response.data || response;
      console.log('Page Data:', pageData);
      console.log('Status:', pageData?.status);
      console.log('Status Check:', pageData?.status === 'Active');
      setPageData(pageData);
      setLoading(false);
    }
    fetchPage();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!pageData || pageData.status !== 'Active') {
    console.log('Page Not Found Check:', { pageData, status: pageData?.status });
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
          {process.env.NODE_ENV === 'development' && pageData && (
            <pre className="mt-4 text-xs text-left">{JSON.stringify(pageData, null, 2)}</pre>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <article className="prose prose-lg max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">{pageData.name}</h1>
        <div dangerouslySetInnerHTML={{ __html: pageData.content }} />
      </article>
    </div>
  );
}
