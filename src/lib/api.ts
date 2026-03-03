import type {
  Service,
  Testimonial,
  NavLink,
  Doctor,
  TimeSlot,
  TextContent,
  FaqItem,
  BeforeAfterItem,
  TeamMember,
  HeroSlide,
  CmsData,
  AppConfig,
  Palette,
  Variant,
  TopbarData,
  NavbarItem,
  NavbarData,
  CarouselSlide,
  WhyChooseUsHeader,
  WhyChooseUsItem,
  HomepageAbout,
  ServicesHeader,
  SectionHeading,
  FooterData,
  BlogPost,
  FaqSectionData,
  TeamHeader,
  FaqHeader,
  NewAboutData,
} from "@/lib/types";
import { API_BASE_URL, BASE_URL } from "./config";

// Mock Data
const navLinks: CmsData<NavLink[]> = {
  page: "home",
  section: "navbar",
  data: [
    { id: "1", text: "Home", link: "/" },
    { id: "2", text: "Services", link: "/service" },
    { id: "3", text: "Appointments", link: "/appointments" },
    { id: "4", text: "FAQ", link: "/faq" },
    { id: "5", text: "Contact Us", link: "/contact" },
  ],
};

const heroSlides: CmsData<HeroSlide[]> = {
  page: "home",
  section: "hero",
  data: [
    {
      id: "slide1",
      image:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756881895/beautician-doing-filler-injection-female-client_tzwope.jpg",
      headline_small: "Expert Skincare Solutions",
      headline_main: "Transforming Skin Health",
      description:
        "Discover personalized dermatological care with our team of experts. We offer the latest treatments for all your skin concerns.",
      button_text: "Our Services",
      button_link: "/service",
    },
    {
      id: "1752840916430",
      image:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756881893/cosmetology-doctor-patien_hf1gu8.jpg",
      headline_small: "Compassionate Patient Care",
      headline_main: "Your Health is Our Priority",
      description:
        "Your health and comfort are our top priorities. Experience a welcoming environment and dedicated healthcare professionals.",
      button_text: "Meet Our Team",
      button_link: "/contact",
    },
    {
      id: "1753168144282",
      image:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756881887/view-from-rejuvenation-beautiful-woman-enjoying-cosmetology-procedures-beauty-salon-dermatology-hands-blue-glows-healthcare-therapy-botox_ep5vpq.jpg",
      headline_small: "Advanced Hair Treatments",
      headline_main: "Solutions for Healthy Hair",
      description:
        "From hair restoration to scalp health, we provide comprehensive solutions to help you regain your confidence.",
      button_text: "Learn More",
      button_link: "/service#hair-care",
    },
    {
      id: "1756881873000",
      image:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756881873/woman-making-beauty-procedures-beauty-salon_sbci7l.jpg",
      headline_small: "State-of-the-Art Procedures",
      headline_main: "Innovative Beauty Treatments",
      description:
        "Utilizing the latest technology to provide you with safe, effective, and minimally invasive beauty procedures.",
      button_text: "Book an Appointment",
      button_link: "/appointments",
    },
  ],
};

const services: CmsData<Service[]> = {
  page: "services",
  section: "all_services",
  data: [
    {
      id: "dermatology",
      title: "Dermatology",
      slug: "dermatology",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=60",
      alt_text: "Dermatology treatments",
      description: "Expert care for all skin conditions.",
      short_description:
        "Comprehensive diagnosis and treatment for acne, eczema, and more.",
      meta_title: "Dermatology Services",
      meta_description: "Expert care for all skin conditions.",
      keywords: ["skin", "dermatology", "acne"],
      short_highlights: [
        "Expert Dermatologists",
        "Advanced Technology",
        "Personalized Care",
      ],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Book Appointment",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
    {
      id: "cosmetic-treatments",
      title: "Cosmetic Treatments",
      slug: "cosmetic-treatments",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop&q=60",
      alt_text: "Cosmetic treatments",
      description: "Enhance your natural beauty with advanced procedures.",
      short_description: "Botox, fillers, and chemical peels for rejuvenation.",
      meta_title: "Cosmetic Treatments",
      meta_description: "Enhance your natural beauty.",
      keywords: ["beauty", "cosmetic", "botox"],
      short_highlights: [
        "Natural Results",
        "FDA Approved",
        "Expert Practitioners",
      ],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Book Consultation",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
    {
      id: "hair-care",
      title: "Hair Care",
      slug: "hair-care",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=60",
      alt_text: "Hair care services",
      description: "Advanced solutions for hair loss and scalp issues.",
      short_description:
        "Treatments for hair fall, dandruff, and scalp health.",
      meta_title: "Hair Care Services",
      meta_description: "Advanced solutions for hair loss.",
      keywords: ["hair", "loss", "scalp"],
      short_highlights: [
        "Advanced Diagnostics",
        "Effective Treatments",
        "Healthy Hair",
      ],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Start Treatment",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
    {
      id: "aesthetic-services",
      title: "Aesthetic Services",
      slug: "aesthetic-services",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&auto=format&fit=crop&q=60",
      alt_text: "Aesthetic services",
      description: "Personalized services to enhance your appearance.",
      short_description:
        "Laser hair removal, skin tightening, and body contouring.",
      meta_title: "Aesthetic Services",
      meta_description: "Personalized aesthetic services.",
      keywords: ["aesthetic", "laser", "body"],
      short_highlights: ["Non-invasive", "Latest Tech", "Custom Plans"],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Get Started",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
    {
      id: "general-medicine",
      title: "General Medicine",
      slug: "general-medicine",
      image:
        "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=60",
      alt_text: "General medicine",
      description: "Comprehensive healthcare for your overall well-being.",
      short_description:
        "Preventive care, diagnosis, and treatment of health issues.",
      meta_title: "General Medicine",
      meta_description: "Comprehensive healthcare.",
      keywords: ["health", "medicine", "wellness"],
      short_highlights: [
        "Holistic Care",
        "Experienced Doctors",
        "Preventive Health",
      ],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Visit Us",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
    {
      id: "wellness-services",
      title: "Wellness Services",
      slug: "wellness-services",
      image:
        "https://images.unsplash.com/photo-1544367563-12123d89a5cd?w=800&auto=format&fit=crop&q=60",
      alt_text: "Wellness services",
      description: "Holistic approaches to health and wellness.",
      short_description:
        "Nutritional counseling, stress management, and lifestyle coaching.",
      meta_title: "Wellness Services",
      meta_description: "Holistic approaches to health.",
      keywords: ["wellness", "nutrition", "stress"],
      short_highlights: [
        "Balanced Life",
        "Lifestyle Coaching",
        "Mental Health",
      ],
      enabled: true,
      primaryButton: {
        enabled: true,
        buttonText: "Join Now",
        chooseModuleToOpen: "appointment",
      },
      secondaryButton: {
        enabled: false,
        buttonText: "Learn More",
        chooseModuleToOpen: "link",
      },
    },
  ],
};

const testimonials: CmsData<Testimonial[]> = {
  page: "home",
  section: "testimonials",
  data: [
    {
      id: "1",
      name: "Ananya Sharma",
      title: "Satisfied Patient",
      quote:
        "The care I received at SRM Arnik was exceptional. The doctors are knowledgeable and the staff is very welcoming. My skin has never looked better!",
      rating: 5,
      avatarUrl: "https://picsum.photos/100/100?random=1",
    },
    {
      id: "2",
      name: "Rohan Mehra",
      title: "Happy Client",
      quote:
        "Booking an appointment was easy and the clinic is very modern and clean. The doctor listened to my concerns and the treatment was very effective. Highly recommended.",
      rating: 5,
      avatarUrl: "https://picsum.photos/100/100?random=2",
    },
    {
      id: "3",
      name: "Priya Singh",
      title: "Long-time Patient",
      quote:
        "I've been visiting SRM Arnik for years for my skin and general health. They have the best team of doctors and the latest technology. I trust them completely.",
      rating: 5,
      avatarUrl: "https://picsum.photos/100/100?random=3",
    },
  ],
};

const doctors: CmsData<Doctor[]> = {
  page: "all",
  section: "doctors",
  data: [
    {
      id: "1",
      name: "Dr. Alok Verma",
      specializations: ["Dermatology", "Cosmetic Treatments"],
      avatarUrl: "https://picsum.photos/100/100?random=5",
    },
    {
      id: "2",
      name: "Dr. Sunita Gupta",
      specializations: ["General Medicine", "Wellness"],
      avatarUrl: "https://picsum.photos/100/100?random=6",
    },
    {
      id: "3",
      name: "Dr. Rajesh Kumar",
      specializations: ["Hair Care", "Aesthetic Services"],
      avatarUrl: "https://picsum.photos/100/100?random=7",
    },
  ],
};

const timeSlots: CmsData<TimeSlot[]> = {
  page: "appointments",
  section: "time_slots",
  data: [
    { id: "1", time: "10:00 AM - 11:00 AM" },
    { id: "2", time: "11:00 AM - 12:00 PM" },
    { id: "3", time: "12:00 PM - 01:00 PM" },
    { id: "4", time: "04:00 PM - 05:00 PM" },
    { id: "5", time: "05:00 PM - 06:00 PM" },
  ],
};

const textContents: Record<string, CmsData<TextContent>> = {
  "home-intro": {
    page: "home",
    section: "intro",
    data: {
      id: "home-intro",
      title: "About SRM ARNIK SKIN & HEALTHCARE CLINIC",
      body: "SRM ARNIK SKIN & HEALTHCARE CLINIC aims to be a one-stop destination for health and aesthetic needs, combining specialized dermatology with the convenience of multi-specialty medical care. We are committed to providing exceptional service and outstanding results.",
      imageUrl: `${BASE_URL}/uploads/1754319101439-Home_Page5x6.jpg`,
      imageUrl2: "https://picsum.photos/600/400",
    },
  },
};

const beforeAfters: CmsData<BeforeAfterItem[]> = {
  page: "home",
  section: "before_after",
  data: [
    {
      id: "1",
      beforeImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880975/27E5235C-51CB-4CF1-A76C-DF7C9C87FEA1_fdtarf.jpg",
      afterImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880980/85C741D5-467F-4D99-896D-877826DB0A11_1_201_a_bcl7ml.jpg",
      title: "Acne Scar Reduction",
      description:
        "Microneedling and laser therapy sessions to significantly reduce the appearance of acne scars.",
    },
    {
      id: "2",
      beforeImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880956/A47C3CC8-BD6E-4927-ACBA-D37696A2DD34_gbqy4t.jpg",
      afterImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880966/6728572D-927B-4CFA-91D2-F8F2978C2E24_cdyc4l.jpg",
      title: "Anti-Aging Treatment",
      description:
        "A combination of Botox and dermal fillers to smooth fine lines and restore youthful volume.",
    },
    {
      id: "3",
      beforeImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880939/CA78FFBC-8B7C-44DE-9676-53051667EADA_1_201_a_gptjtl.jpg",
      afterImageUrl:
        "https://res.cloudinary.com/dlcn4rghm/image/upload/v1756880934/F34A90BC-7AB6-4F10-83C4-EB0DD46F90B8_1_201_a_fw7jgt.jpg",
      title: "Pigmentation Correction",
      description:
        "Chemical peels and laser treatments to even out skin tone and reduce hyperpigmentation.",
    },
  ],
};

const DEFAULT_APP_CONFIG: AppConfig = {
  variant: "v1",
  palette: "default",
};

// Mock API Functions
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function getNavLinks() {
  await delay(50);
  return navLinks;
}

export async function getHeroSlides() {
  await delay(100);
  return heroSlides;
}

export async function getHero(): Promise<CmsData<any>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/hero`);
    if (!response.ok) throw new Error("Failed to fetch hero");
    const data = await response.json();
    // API returns data as { services: [], isEnable: true }
    return data;
  } catch (error) {
    console.error("getHero error:", error);
    return {
      page: "home",
      section: "hero",
      data: {},
    };
  }
}

export async function getHomePageAbout(): Promise<CmsData<any>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/homepage_about`);
    if (!response.ok) throw new Error("Failed to fetch hero");
    const data = await response.json();
    // API returns data as { services: [], isEnable: true }
    return data;
  } catch (error) {
    console.error("getHero error:", error);
    return {
      page: "home",
      section: "homepage_about",
      data: {},
    };
  }
}

export async function getServices(): Promise<CmsData<Service[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/services`);
    if (!response.ok) throw new Error("Failed to fetch services");
    const data = await response.json();
    // API returns data as { services: [], isEnable: true }
    return data;
  } catch (error) {
    console.error("getServices error:", error);
    return {
      page: "home",
      section: "services",
      data: [],
    };
  }
}

export async function getServicesHeader(): Promise<CmsData<ServicesHeader>> {
  const response = await fetch(`${API_BASE_URL}/home/whatWeDo`);
  const data = await response.json();
  return data;
}

export async function getServiceById(id: string) {
  await delay(50);
  const serviceData = services.data.find((s) => s.id === id);
  return {
    ...services,
    data: serviceData,
  };
}

export async function getServiceBySlug(
  slug: string,
): Promise<CmsData<Service | null>> {
  const response = await fetch(`${API_BASE_URL}/home/services`);
  const data = await response.json();
  const service = data.data.find((s: Service) => s.slug === slug);
  return {
    ...data,
    data: service || null,
  };
}

export async function getTestimonials(): Promise<CmsData<Testimonial[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/testimonials`);
    if (!response.ok) throw new Error("Failed to fetch testimonials");
    const data = await response.json();
    // API returns data as array directly, not wrapped
    const testimonials = Array.isArray(data.data) ? data.data : [];
    return { ...data, data: testimonials };
  } catch (error) {
    console.error("getTestimonials error:", error);
    return { page: "home", section: "testimonials", data: [] };
  }
}

export async function getTestimonialsHeader(): Promise<
  CmsData<SectionHeading>
> {
  const response = await fetch(`${API_BASE_URL}/home/testimonialsHeader`);
  const data = await response.json();
  return data;
}

export async function getDoctors() {
  await delay(50);
  return doctors;
}

export async function getTeamMembers(): Promise<CmsData<TeamMember[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/about/teamMembers`);
    if (!response.ok) throw new Error("Failed to fetch team members");
    const data = await response.json();
    // API returns data as array directly
    const members = Array.isArray(data.data) ? data.data : [];
    return { ...data, data: members };
  } catch (error) {
    console.error("getTeamMembers error:", error);
    return { page: "about", section: "team", data: [] };
  }
}

export async function getTeamHeader(): Promise<CmsData<TeamHeader>> {
  const response = await fetch(`${API_BASE_URL}/about/teamHeader`);
  const data = await response.json();
  return data;
}

export async function getTimeSlots() {
  await delay(150);
  // In a real app, this would depend on the doctor and date
  return timeSlots;
}

export async function getTextContent(id: string) {
  await delay(50);
  const content = textContents[id];
  return (
    content || {
      page: "error",
      section: "error",
      data: { id: "not-found", title: "Content not found", body: "" },
    }
  );
}

export async function getFaqItems(): Promise<CmsData<FaqItem[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/faqs`);
    if (!response.ok) throw new Error("Failed to fetch FAQ items");
    const data = await response.json();
    // API returns data as array directly
    const items = Array.isArray(data.data) ? data.data : [];
    return { ...data, data: items };
  } catch (error) {
    console.error("getFaqItems error:", error);
    return { page: "home", section: "faq", data: [] };
  }
}

export async function getFaqHeader(): Promise<CmsData<FaqHeader>> {
  const response = await fetch(`${API_BASE_URL}/home/faqHeader`);
  const data = await response.json();
  return data;
}

export async function getFooterData(): Promise<CmsData<FooterData>> {
  const response = await fetch(`${API_BASE_URL}/home/footer`);
  const data = await response.json();
  return data;
}

export async function getContactInfo(): Promise<CmsData<any>> {
  const response = await fetch(`${API_BASE_URL}/contact/contactInfo`);
  const data = await response.json();
  return data;
}

export async function getContactForm(): Promise<CmsData<any>> {
  const response = await fetch(`${API_BASE_URL}/contact/form`);
  const data = await response.json();
  return data;
}

export async function getContactMap(): Promise<CmsData<any>> {
  const response = await fetch(`${API_BASE_URL}/contact/mapEmbedUrl`);
  const data = await response.json();
  return data;
}

export async function getContactHeader(): Promise<CmsData<any>> {
  const response = await fetch(`${API_BASE_URL}/contact/header`);
  const data = await response.json();
  return data;
}

export async function getBeforeAfters(): Promise<CmsData<BeforeAfterItem[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/before_after`);
    if (!response.ok) throw new Error("Failed to fetch before/after items");
    const data = await response.json();
    // API returns data as array directly
    const items = Array.isArray(data.data) ? data.data : [];
    return { ...data, data: items };
  } catch (error) {
    console.error("getBeforeAfters error:", error);
    return { page: "home", section: "before_after", data: [] };
  }
}

export async function getBlogPosts(): Promise<CmsData<BlogPost[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/blog`);
    if (!response.ok) throw new Error("Failed to fetch blog posts");
    const data = await response.json();
    // API returns data as array directly
    const posts = Array.isArray(data.data) ? data.data : [];
    return { ...data, data: posts };
  } catch (error) {
    console.error("getBlogPosts error:", error);
    return { page: "home", section: "blog", data: [] };
  }
}

export async function getBlogHeader(): Promise<CmsData<SectionHeading>> {
  const response = await fetch(`${API_BASE_URL}/home/blogHeader`);
  const data = await response.json();
  return data;
}

export async function getFaqSectionData(): Promise<CmsData<FaqSectionData>> {
  return {
    page: "home",
    section: "faq-section",
    data: {
      id: "faq-section",
      title: "Frequently Asked Questions",
      subtitle:
        "Find answers to common questions about our services, appointments, and policies.",
      imageUrl:
        "https://media.istockphoto.com/id/1213007232/vector/ask-the-doctor-doctor-medical-professional-is-standing-in-front-of-a-question-mark-simply.jpg?s=612x612&w=0&k=20&c=k-E_i79kSTrORT5IORnNIiNRQvsuKIdhqYBbmzaV4j8=",
      ctaTitle: "Need Personal Assistance?",
      ctaDescription:
        "Our expert team is available to answer any specific questions about your care.",
      ctaButtonText: "Schedule a Consultation",
    },
  };
}

export async function getSectionHeading(
  sectionId: string,
): Promise<CmsData<SectionHeading>> {
  const headings: Record<string, SectionHeading> = {
    services: {
      id: "services",
      title: "Services at SRM Skin & Healthcare Clinic",
      subtitle:
        "A comprehensive breakdown of our specialized services designed to provide you with the highest standard of care.",
    },
    testimonials: {
      id: "testimonials",
      title: "What Our Patients Say",
      subtitle: "Real stories from people we've had the privilege to care for.",
    },
    team: {
      id: "team",
      title: "Meet Our Team",
      subtitle:
        "Our highly qualified team of dermatologists, aesthetic specialists, and healthcare professionals brings together decades of experience to provide you with the best possible care.",
    },
    "why-choose-us": {
      id: "why-choose-us",
      title: "Why SRM Arnik Skin & Healthcare Clinic",
      subtitle:
        "We are Committed to Provide Exceptional Service & Outstanding Results. We Help You Feel Better, Inside and Out.",
    },
    "before-after": {
      id: "before-after",
      title: "Real Results, Real Confidence",
      subtitle: "See the transformative results our patients have experienced.",
    },
    faq: {
      id: "faq",
      title: "Frequently Asked Questions",
      subtitle:
        "Find answers to common questions about our services, appointments, and policies.",
    },
    appointment: {
      id: "appointment",
      title: "Ready to Start Your Journey?",
      subtitle:
        "Schedule a consultation with our experts today. We are here to help you achieve your health and wellness goals.",
    },
  };

  return {
    page: "home",
    section: "headings",
    data: headings[sectionId] || headings["services"],
  };
}

export async function getAppConfig(): Promise<CmsData<AppConfig>> {
  try {
    if (typeof window === "undefined") {
      return {
        page: "admin",
        section: "config",
        data: DEFAULT_APP_CONFIG,
      };
    }

    const stored = localStorage.getItem("app-config");
    const config = stored ? JSON.parse(stored) : DEFAULT_APP_CONFIG;

    return {
      page: "admin",
      section: "config",
      data: config,
    };
  } catch (error) {
    console.error("getAppConfig error:", error);
    return {
      page: "admin",
      section: "config",
      data: DEFAULT_APP_CONFIG,
    };
  }
}

export async function updateAppConfig(
  config: AppConfig,
): Promise<{ success: boolean; message?: string }> {
  try {
    if (typeof window === "undefined") {
      return { success: false, message: "Cannot update config on server" };
    }

    localStorage.setItem("app-config", JSON.stringify(config));
    return { success: true };
  } catch (error) {
    console.error("updateAppConfig error:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to save configuration",
    };
  }
}

export async function getAppConfigServer(): Promise<CmsData<AppConfig>> {
  return {
    page: "admin",
    section: "config",
    data: DEFAULT_APP_CONFIG,
  };
}

export async function getTopbarData(): Promise<CmsData<TopbarData>> {
  const response = await fetch(`${API_BASE_URL}/home/topbar`);
  const data = await response.json();
  return data;
}

export async function getNavbarData(): Promise<
  CmsData<NavbarData | NavbarItem[]>
> {
  const response = await fetch(`${API_BASE_URL}/home/navbar`);
  const data = await response.json();
  return data;
}

export async function getCarouselData(): Promise<CmsData<CarouselSlide[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/carousel`);
    if (!response.ok) throw new Error("Failed to fetch carousel data");
    const data = await response.json();
    // API returns data as { slides: [], isEnable: true }
    return data;
  } catch (error) {
    console.error("getCarouselData error:", error);
    return {
      page: "home",
      section: "carousel",
      data: [],
    };
  }
}

export async function getWhyChooseUsHeader(): Promise<
  CmsData<WhyChooseUsHeader>
> {
  const response = await fetch(`${API_BASE_URL}/home/whyChooseUsHeader`);
  const data = await response.json();
  return data;
}

export async function getWhyChooseUsData(): Promise<
  CmsData<WhyChooseUsItem[]>
> {
  const response = await fetch(`${API_BASE_URL}/home/whyChooseUs`);
  const data = await response.json();
  return data;
}

export async function getHomepageAbout(): Promise<CmsData<HomepageAbout | null>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/homepage_about`);
    if (!response.ok) throw new Error("Failed to fetch homepage about");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("getHomepageAbout error:", error);
    return { page: "home", section: "about", data: null };
  }
}

export async function getAboutDetails(): Promise<
  CmsData<{ vision: string; overview: string }>
> {
  const response = await fetch(`${API_BASE_URL}/about/aboutDetails`);
  const data = await response.json();
  return data;
}

export async function getAboutHighlights(): Promise<
  CmsData<{ id: string; icon: string; title: string; description: string }[]>
> {
  const response = await fetch(`${API_BASE_URL}/about/highlights`);
  const data = await response.json();
  return data;
}

export async function getSettings(): Promise<CmsData<any>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/settings`);
    const data = await response.json();

    // If no data or empty data, return fallback
    if (!data.data || Object.keys(data.data).length === 0) {
      return {
        page: "home",
        section: "settings",
        data: {
          enabled: true,
          version: "v4",
          colorPalette: "default",
          availableVersions: [
            { name: "v1", label: "Classic Style" },
            { name: "v2", label: "Modern Style" },
            { name: "v3", label: "Minimal Style" },
            { name: "v4", label: "Advanced Style" },
          ],
          availablePalettes: [
            {
              name: "default",
              label: "Default",
              colors: ["hsl(173 80% 25%)", "hsl(174 65% 85%)"],
            },
            {
              name: "green",
              label: "Green",
              colors: ["hsl(142 76% 36%)", "hsl(142 50% 90%)"],
            },
            {
              name: "blue",
              label: "Blue",
              colors: ["hsl(217 91% 60%)", "hsl(216 100% 97%)"],
            },
            {
              name: "rose",
              label: "Rose",
              colors: ["hsl(347 77% 58%)", "hsl(347 30% 92%)"],
            },
            {
              name: "indigo",
              label: "Indigo",
              colors: ["hsl(245 86% 59%)", "hsl(245 50% 93%)"],
            },
            {
              name: "orange",
              label: "Orange",
              colors: ["hsl(25 95% 53%)", "hsl(25 50% 94%)"],
            },
            {
              name: "slate",
              label: "Slate",
              colors: ["hsl(215 39% 51%)", "hsl(215 20% 92%)"],
            },
            {
              name: "stone",
              label: "Stone",
              colors: ["hsl(35 22% 50%)", "hsl(35 15% 91%)"],
            },
            {
              name: "violet",
              label: "Violet",
              colors: ["hsl(262 82% 62%)", "hsl(262 50% 93%)"],
            },
            {
              name: "teal",
              label: "Teal",
              colors: ["hsl(180 75% 40%)", "hsl(180 40% 90%)"],
            },
            {
              name: "red",
              label: "Red",
              colors: ["hsl(0 72% 51%)", "hsl(0 80% 96%)"],
            },
          ],
        },
      };
    }

    return data;
  } catch (error) {
    console.error("Failed to fetch settings, using fallback:", error);
    return {
      page: "home",
      section: "settings",
      data: {
        enabled: true,
        version: "v4",
        colorPalette: "default",
      },
    };
  }
}

export async function updateSettings(
  version: string,
  colorPalette: string,
): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODZiNmJiMTkwZWFmMjVhOGRjNDllNTUiLCJpYXQiOjE3NTgzODE5OTksImV4cCI6MTc1ODk4Njc5OX0.rYw9J8V8SQRRLSOe-mBM7DKq21E3srXi2HbNBABRBMw",
      },
      body: JSON.stringify({
        page: "home",
        section: "settings",
        data: {
          enabled: true,
          version,
          colorPalette,
          availableVersions: [
            { name: "v1", label: "Classic Style" },
            { name: "v2", label: "Modern Style" },
            { name: "v3", label: "Minimal Style" },
            { name: "v4", label: "Advanced Style" },
          ],
          availablePalettes: [
            {
              name: "default",
              label: "Default",
              colors: ["hsl(173 80% 25%)", "hsl(174 65% 85%)"],
            },
            {
              name: "green",
              label: "Green",
              colors: ["hsl(142 76% 36%)", "hsl(142 50% 90%)"],
            },
            {
              name: "blue",
              label: "Blue",
              colors: ["hsl(217 91% 60%)", "hsl(216 100% 97%)"],
            },
            {
              name: "rose",
              label: "Rose",
              colors: ["hsl(347 77% 58%)", "hsl(347 30% 92%)"],
            },
            {
              name: "indigo",
              label: "Indigo",
              colors: ["hsl(245 86% 59%)", "hsl(245 50% 93%)"],
            },
            {
              name: "orange",
              label: "Orange",
              colors: ["hsl(25 95% 53%)", "hsl(25 50% 94%)"],
            },
            {
              name: "slate",
              label: "Slate",
              colors: ["hsl(215 39% 51%)", "hsl(215 20% 92%)"],
            },
            {
              name: "stone",
              label: "Stone",
              colors: ["hsl(35 22% 50%)", "hsl(35 15% 91%)"],
            },
            {
              name: "violet",
              label: "Violet",
              colors: ["hsl(262 82% 62%)", "hsl(262 50% 93%)"],
            },
            {
              name: "teal",
              label: "Teal",
              colors: ["hsl(180 75% 40%)", "hsl(180 40% 90%)"],
            },
            {
              name: "red",
              label: "Red",
              colors: ["hsl(0 72% 51%)", "hsl(0 80% 96%)"],
            },
          ],
        },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update settings");
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to update settings:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to save settings",
    };
  }
}

export async function bookAppointment(data: {
  doctorId: string;
  date: Date;
  timeSlotId: string;
  patientName: string;
}): Promise<{ success: boolean; message: string }> {
  await delay(500);
  console.log("Booking appointment with data:", data);
  // Simulate potential failure
  if (Math.random() > 0.9) {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
  const doctor = doctors.data.find((d) => d.id === data.doctorId);
  const timeSlot = timeSlots.data.find((t) => t.id === data.timeSlotId);
  return {
    success: true,
    message: `Appointment confirmed with ${
      doctor?.name
    } on ${data.date.toDateString()} at ${timeSlot?.time}.`,
  };
}

export async function uploadFile(
  file: File,
): Promise<{ success: boolean; message: string; fileUrl?: string }> {
  await delay(1000);
  console.log("Uploading file:", file.name, file.size);
  if (Math.random() > 0.8) {
    return { success: false, message: "File upload failed. Please try again." };
  }
  return {
    success: true,
    message: "File uploaded successfully.",
    fileUrl: `/uploads/${file.name}`,
  };
}

export async function getDoctorsAPI(): Promise<any[]> {
  const response = await fetch(
    `${API_BASE_URL.replace("/cms", "")}/public/doctors`,
  );
  const data = await response.json();
  return data;
}

export async function getBookingServices(): Promise<any[]> {
  const response = await fetch(`${API_BASE_URL.replace("/cms", "")}/services`);
  const data = await response.json();
  return data;
}

export async function getAvailableSlots(
  doctorId: string,
  date: string,
): Promise<{
  success: boolean;
  data?: {
    availableSlots: string[];
    doctorId: string;
    date: string;
    totalSlots: number;
    summary: {
      booked: number;
      available: number;
    };
    slotsWithCapacity: Array<{
      time: string;
      capacity: number;
      booked: number;
      available: number;
      isFull: boolean;
    }>;
  };
}> {
  const response = await fetch(
    `${API_BASE_URL.replace(
      "/cms",
      "",
    )}/timeslots/availability/${doctorId}/${date}`,
  );
  const data = await response.json();
  return data;
}

export async function bookAppointmentAPI(
  appointmentData: any,
): Promise<{ success: boolean; message: string }> {
  const response = await fetch(
    `${API_BASE_URL.replace("/cms", "")}/appointment-booking/book`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointmentData),
    },
  );

  if (response.ok) {
    return { success: true, message: "Appointment booked successfully" };
  } else {
    const errorData = await response.json();
    return {
      success: false,
      message: errorData.message || "Failed to book appointment",
    };
  }
}

export async function getPageBySlug(slug: string) {
  const response = await fetch(
    `${API_BASE_URL.replace("/cms", "")}/pages/${slug}`,
  );
  const data = await response.json();
  return data;
}
export async function getNewAbout(): Promise<CmsData<NewAboutData>> {
  try {
    const response = await fetch(`${API_BASE_URL}/home/newAbout`, { next: { revalidate: 0 } });
    if (!response.ok) throw new Error("Failed to fetch new about data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("getNewAbout error:", error);
    return {
      page: "home",
      section: "newAbout",
      data: {} as NewAboutData
    };
  }
}
