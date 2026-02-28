import { getBlogPosts } from "@/lib/api";
import { BlogSection } from "@/components/sections/blog-section";
import { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSEO('blog');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default async function BlogPage() {
  const blogData = await getBlogPosts();

  return (
    <main>
      <BlogSection posts={blogData.data} showAll={true} />
    </main>
  );
}
