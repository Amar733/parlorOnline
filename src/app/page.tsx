"use client";

import { useEffect, useState } from "react";
import {
  getServices,
  getTestimonials,
  getFaqItems,
  getBeforeAfters,
  getTeamMembers,
  getCarouselData,
  getHomepageAbout,
  getBlogPosts,
} from "@/lib/api";
import { HomeHeroSlider } from "@/components/sections/home-hero-slider";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";
import { ContentBlock } from "@/components/sections/content-block";
import { Separator } from "@/components/ui/separator";
import { FaqSection } from "@/components/sections/faq-section";
import { BeforeAfterSlider } from "@/components/sections/before-after-slider";
import { TeamSection } from "@/components/sections/team-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { HomeAppointment } from "@/components/sections/home-appointment";
import { HomeContact } from "@/components/sections/home-contact";
import { BlogSection } from "@/components/sections/blog-section";
import { Skeleton } from "@/components/ui/skeleton";
import type {
  CarouselSlide,
  Service,
  Testimonial,
  FaqItem,
  BeforeAfterItem,
  TeamMember,
  HomepageAbout,
  BlogPost,
} from "@/lib/types";
import HomePage from "@/components/sections/parlor-home-page";
import AboutPage from "@/components/sections/parlor-about-page";

function HomePageSkeleton() {
  return (
    <div className="space-y-12">
      <Skeleton className="h-[85vh] w-full" />
      <div className="container">
        <Skeleton className="h-48 w-full" />
      </div>
      <div className="container">
        <Skeleton className="h-96 w-full" />
      </div>
    </div>
  );
}

export default function Home() {
  const [heroSlides, setHeroSlides] = useState<CarouselSlide[]>([]);
  const [heroEnabled, setHeroEnabled] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [servicesEnabled, setServicesEnabled] = useState(true);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [aboutContent, setAboutContent] = useState<HomepageAbout | null>(null);
  const [faqItems, setFaqItems] = useState<FaqItem[]>([]);
  const [beforeAfters, setBeforeAfters] = useState<BeforeAfterItem[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [
          heroSlidesData,
          servicesData,
          testimonialsData,
          aboutContentData,
          faqItemsData,
          beforeAftersData,
          teamMembersData,
          blogPostsData,
        ] = await Promise.all([
          getCarouselData(),
          getServices(),
          getTestimonials(),
          getHomepageAbout(),
          getFaqItems(),
          getBeforeAfters(),
          getTeamMembers(),
          getBlogPosts(),
        ]);

        const slidesArray = Array.isArray(heroSlidesData.data?.slides) ? heroSlidesData.data.slides : [];
        setHeroSlides(slidesArray.filter((slide: any) => slide.enabled !== false));
        setHeroEnabled(heroSlidesData.data?.isEnable !== false);
        const servicesArray = servicesData.data?.services || (Array.isArray(servicesData.data) ? servicesData.data : []);
        const filteredServices = Array.isArray(servicesArray) ? servicesArray.filter((service: Service) => service.enabled !== false) : [];
        console.log('Services data:', { servicesArray, filteredServices, isEnable: servicesData.data?.isEnable });
        setServices(filteredServices);
        setServicesEnabled(servicesData.data?.isEnable !== false);
        setTestimonials(Array.isArray(testimonialsData.data) ? testimonialsData.data : []);
        setAboutContent(aboutContentData.data || null);
        setFaqItems(Array.isArray(faqItemsData.data) ? faqItemsData.data : []);
        setBeforeAfters(Array.isArray(beforeAftersData.data) ? beforeAftersData.data : []);
        setTeamMembers(Array.isArray(teamMembersData.data) ? teamMembersData.data : []);
        setBlogPosts(Array.isArray(blogPostsData.data) ? blogPostsData.data : []);
      } catch (error) {
        console.error("Failed to fetch home page data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <HomePageSkeleton />;
  }

  return (
    <div className="flex flex-col">
      <HomePage/>
      <AboutPage/>
      {/* {heroEnabled && heroSlides.length > 0 && <HomeHeroSlider slides={heroSlides} />} */}
      {/* {aboutContent && aboutContent.isEnable !== false && <ContentBlock content={aboutContent} />} */}
      <Separator className="my-12" />
      {servicesEnabled && services.length > 0 && <ServicesOverview services={services} />}
      <WhyChooseUs />
      {/* <TeamSection members={teamMembers} /> */}
      {/* <BeforeAfterSlider items={beforeAfters} /> */}
      {/* <TestimonialsCarousel testimonials={testimonials} /> */}
      {/* <BlogSection posts={blogPosts} /> */}
      {/* <HomeAppointment /> */}
      <FaqSection items={faqItems} />
      {/* <HomeContact /> */}
    </div>
  );
}
