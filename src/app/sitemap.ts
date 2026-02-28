import { MetadataRoute } from 'next';
import { API_BASE_URL } from '@/lib/config';
import { getTopbarData, getServices, getTeamMembers, getBlogPosts } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Use environment variable or fallback
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://99clinix.com';

  // Fetch all dynamic content
  const [pagesRes, servicesRes, teamRes, blogRes] = await Promise.all([
    fetch(`${API_BASE_URL}/pages`, { cache: 'no-store' }).catch(() => ({ json: () => [] })),
    getServices().catch(() => ({ data: { services: [] } })),
    getTeamMembers().catch(() => ({ data: [] })),
    getBlogPosts().catch(() => ({ data: [] }))
  ]);

  const pages = await pagesRes.json?.() || pagesRes;
  const activePages = Array.isArray(pages) ? pages : (pages.data || []);
  const services = servicesRes.data?.services || servicesRes.data || [];
  const team = teamRes.data || [];
  const blogs = blogRes.data || [];

  const dynamicPages = activePages
    .filter((page: any) => page.status === 'Active')
    .map((page: any) => ({
      url: `${baseUrl}/page/${page.slug}`,
      lastModified: page.updated_at || new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  const servicePages = services
    .filter((service: any) => service.enabled)
    .map((service: any) => ({
      url: `${baseUrl}/service/${service.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  const teamPages = team
    .filter((member: any) => member.slug && member.slug.trim())
    .map((member: any) => ({
      url: `${baseUrl}/team/${member.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  const blogPages = blogs
    .filter((blog: any) => blog.slug && blog.slug.trim())
    .map((blog: any) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.date || new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/service`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/appointments`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/team`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...dynamicPages,
    ...servicePages,
    ...teamPages,
    ...blogPages,
  ];
}
