import { getTopbarData, getServicesHeader, getContactHeader, getHomepageAbout, getFaqHeader, getBlogHeader, getTeamHeader, getNewAbout } from "./api";

export interface PageSEO {
  title: string;
  description: string;
  keywords: string;
  schemaMarkup?: string;
}

export async function getPageSEO(page: string): Promise<PageSEO> {
  const topbarData = await getTopbarData();
  const fallbackSchema = topbarData.data?.seo?.schemaMarkup || '';
  
  try {
    if (page === 'home') {
      if (topbarData.data?.seo) {
        return {
          title: topbarData.data.seo.title || getDefaultSEO('home').title,
          description: topbarData.data.seo.description || getDefaultSEO('home').description,
          keywords: topbarData.data.seo.keywords?.join(', ') || getDefaultSEO('home').keywords,
          schemaMarkup: topbarData.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'service') {
      const servicesHeader = await getServicesHeader();
      if (servicesHeader.data?.seo) {
        return {
          title: servicesHeader.data.seo.title || getDefaultSEO('service').title,
          description: servicesHeader.data.seo.description || getDefaultSEO('service').description,
          keywords: servicesHeader.data.seo.keywords?.join(', ') || getDefaultSEO('service').keywords,
          schemaMarkup: servicesHeader.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'contact') {
      const contactHeader = await getContactHeader();
      if (contactHeader.data?.seo) {
        return {
          title: contactHeader.data.seo.title || getDefaultSEO('contact').title,
          description: contactHeader.data.seo.description || getDefaultSEO('contact').description,
          keywords: contactHeader.data.seo.keywords?.join(', ') || getDefaultSEO('contact').keywords,
          schemaMarkup: contactHeader.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'about') {
      const aboutData = await getNewAbout();
      if (aboutData.data?.seo) {
        return {
          title: aboutData.data.seo.title || getDefaultSEO('about').title,
          description: aboutData.data.seo.description || getDefaultSEO('about').description,
          keywords: aboutData.data.seo.keywords?.join(', ') || getDefaultSEO('about').keywords,
          schemaMarkup: aboutData.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'faq') {
      const faqHeader = await getFaqHeader();
      if (faqHeader.data?.seo) {
        return {
          title: faqHeader.data.seo.title || getDefaultSEO('faq').title,
          description: faqHeader.data.seo.description || getDefaultSEO('faq').description,
          keywords: faqHeader.data.seo.keywords?.join(', ') || getDefaultSEO('faq').keywords,
          schemaMarkup: faqHeader.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'blog') {
      const blogHeader = await getBlogHeader();
      if (blogHeader.data?.seo) {
        return {
          title: blogHeader.data.seo.title || getDefaultSEO('blog').title,
          description: blogHeader.data.seo.description || getDefaultSEO('blog').description,
          keywords: blogHeader.data.seo.keywords?.join(', ') || getDefaultSEO('blog').keywords,
          schemaMarkup: blogHeader.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
    
    if (page === 'team') {
      const teamHeader = await getTeamHeader();
      if (teamHeader.data?.seo) {
        return {
          title: teamHeader.data.seo.title || getDefaultSEO('team').title,
          description: teamHeader.data.seo.description || getDefaultSEO('team').description,
          keywords: teamHeader.data.seo.keywords?.join(', ') || getDefaultSEO('team').keywords,
          schemaMarkup: teamHeader.data.seo.schemaMarkup || fallbackSchema
        };
      }
    }
  } catch (error) {
    console.error(`SEO fetch error for ${page}:`, error);
  }
  
  return { ...getDefaultSEO(page), schemaMarkup: fallbackSchema };
}

function getDefaultSEO(page: string): PageSEO {
  const defaults: Record<string, PageSEO> = {
    home: {
      title: "ClinicPro+ – Complete Clinic Management Software & Appointment System",
      description: "Streamline your clinic with ClinicPro+ – cloud-based clinic management software for doctors. Manage appointments, patient records, billing, EMR, and staff seamlessly.",
      keywords: "clinic management, appointment system, healthcare software, EMR, patient records"
    },
    about: {
      title: "About Us - Expert Healthcare Team | ClinicPro+",
      description: "Learn about our experienced healthcare team and our commitment to providing exceptional medical care and innovative treatment solutions.",
      keywords: "about us, healthcare team, medical experts, clinic history, our mission"
    },
    service: {
      title: "Our Services - Comprehensive Healthcare Solutions | ClinicPro+",
      description: "Explore our wide range of medical services including dermatology, cosmetic treatments, hair care, and wellness programs tailored to your needs.",
      keywords: "medical services, dermatology, cosmetic treatments, hair care, wellness, healthcare solutions"
    },
    contact: {
      title: "Contact Us - Get in Touch | ClinicPro+",
      description: "Contact our healthcare clinic for appointments, inquiries, or consultations. We're here to help with all your medical needs.",
      keywords: "contact us, clinic location, appointment booking, medical consultation, healthcare contact"
    },
    appointments: {
      title: "Book Appointment - Schedule Your Visit | ClinicPro+",
      description: "Book your medical appointment online. Choose your preferred doctor, date, and time slot for a convenient healthcare experience.",
      keywords: "book appointment, schedule visit, online booking, doctor appointment, medical consultation"
    },
    faq: {
      title: "FAQ - Frequently Asked Questions | ClinicPro+",
      description: "Find answers to common questions about our services, appointments, treatments, and policies.",
      keywords: "FAQ, frequently asked questions, help, support, medical queries"
    },
    blog: {
      title: "Blog - Healthcare Insights | ClinicPro+",
      description: "Read our latest articles and insights on healthcare, clinic management, and medical innovations.",
      keywords: "blog, healthcare articles, medical insights, clinic management tips"
    },
    team: {
      title: "Our Team - Healthcare Professionals | ClinicPro+",
      description: "Meet our experienced team of healthcare professionals dedicated to providing exceptional medical care.",
      keywords: "our team, healthcare professionals, medical staff, doctors, specialists"
    },
    'new-about': {
      title: "About Us - 99Clinix",
      description: "Learn more about 99Clinix and our mission to empower healthcare providers.",
      keywords: "about us, healthcare innovation, medical technology, 99Clinix"
    }
  };
  
  return defaults[page] || defaults.home;
}
