"use client";

import { useState, useEffect } from "react";
import type { BlogPost, SectionHeading } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight, Clock, BookOpen } from "lucide-react";
import { useVariant } from "../variant-provider";
import { getBlogHeader } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import { buildImageUrl } from "@/utils/buildImageUrl";

function V1BlogSection({
  posts,
  heading,
  showAll = false,
}: {
  posts: BlogPost[];
  heading: SectionHeading;
  showAll?: boolean;
}) {
  const displayPosts = showAll ? posts : posts.slice(0, 6);

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline">
            {heading.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayPosts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={buildImageUrl(post.imageUrl)}
                  alt={post.alt_text}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-normal mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-foreground/80 text-sm sm:text-base line-clamp-3 mb-4">
                  {post.content.substring(0, 150)}...
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Link href="/blog">
              <Button size="lg">View All Posts</Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function V2BlogSection({
  posts,
  heading,
  showAll = false,
}: {
  posts: BlogPost[];
  heading: SectionHeading;
  showAll?: boolean;
}) {
  const displayPosts = showAll ? posts : posts.slice(0, 5);

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-primary font-headline mb-3 sm:mb-4">
            {heading.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {heading.subtitle}
          </p>
        </div>

        {showAll ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={buildImageUrl(post.imageUrl)}
                    alt={post.alt_text}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-normal mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-foreground/80 text-sm sm:text-base line-clamp-3 mb-4">
                    {post.content.substring(0, 150)}...
                  </p>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {displayPosts.slice(0, 1).map((post) => (
              <Card key={post.id} className="overflow-hidden shadow-lg group">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={buildImageUrl(post.imageUrl)}
                    alt={post.alt_text}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.keywords.slice(0, 2).map((keyword) => (
                      <Badge key={keyword} variant="secondary">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-normal mb-3">
                    {post.title}
                  </h3>
                  <p className="text-foreground/80 text-sm sm:text-base mb-4 line-clamp-4">
                    {post.content.substring(0, 200)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span>{post.author}</span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <Button>Read More</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="space-y-6">
              {displayPosts.slice(1, 5).map((post) => (
                <Card
                  key={post.id}
                  className="overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4 p-4">
                    <div className="w-24 h-24 relative overflow-hidden rounded-lg flex-shrink-0">
                      <Image
                        src={buildImageUrl(post.imageUrl)}
                        alt={post.alt_text}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-normal mb-2 line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="text-sm text-foreground/80 mb-2 line-clamp-2">
                        {post.content.substring(0, 100)}...
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                        <Link href={`/blog/${post.slug}`}>
                          <Button variant="ghost" size="sm">
                            Read
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {!showAll && (
          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Link href="/blog">
              <Button size="lg" variant="outline">
                Explore All Articles
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function V4BlogSection({
  posts,
  heading,
  showAll = false,
}: {
  posts: BlogPost[];
  heading: SectionHeading;
  showAll?: boolean;
}) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const displayPosts = showAll ? posts : posts.slice(0, 6);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <BookOpen className="h-4 w-4" />
            <span>Latest Articles</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground mb-4">
            {heading.title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayPosts.map((post, index) => (
            <Card
              key={post.id}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/80 backdrop-blur-sm"
            >
              <div className="absolute top-4 left-4 bg-primary/10 text-primary p-2 rounded-full z-10">
                <span className="text-xs font-bold">{index + 1}</span>
              </div>
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={buildImageUrl(post.imageUrl)}
                  alt={post.alt_text}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.keywords.slice(0, 2).map((keyword) => (
                    <Badge
                      key={keyword}
                      variant="secondary"
                      className="text-xs"
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-lg font-normal mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-foreground/80 text-sm sm:text-base line-clamp-3 mb-4">
                  {post.content.substring(0, 120)}...
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button
                      size="sm"
                      className="group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      Read <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-card border rounded-lg p-4 mb-6">
            <div className="text-center">
              <div className="text-xl font-bold text-primary">
                {posts.length}
              </div>
              <div className="text-xs text-muted-foreground">Articles</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-primary">
                {currentTime.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
              <div className="text-xs text-muted-foreground">Updated</div>
            </div>
          </div>
          {!showAll && (
            <Link href="/blog">
              <Button size="lg">View All Articles</Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function BlogSection({
  posts,
  showAll = false,
}: {
  posts: BlogPost[];
  showAll?: boolean;
}) {
  const { variant } = useVariant();
  const [heading, setHeading] = useState<SectionHeading | null>(null);
  const [mounted, setMounted] = useState(false);
  const safePosts = Array.isArray(posts) ? posts : [];

  useEffect(() => {
    setMounted(true);
    async function fetchHeading() {
      const headingData = await getBlogHeader();
      setHeading(headingData.data);
    }
    fetchHeading();
  }, []);

  if (!mounted || !heading || heading.isEnable === false || safePosts.length === 0) {
    return null;
  }

  switch (variant) {
    case "v2":
      return (
        <V2BlogSection posts={safePosts} heading={heading} showAll={showAll} />
      );
    case "v4":
      return (
        <V4BlogSection posts={safePosts} heading={heading} showAll={showAll} />
      );
    default:
      return (
        <V1BlogSection posts={safePosts} heading={heading} showAll={showAll} />
      );
  }
}
