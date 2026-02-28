"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import { useVariant } from "../variant-provider";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { API_BASE_URL } from "@/lib/config";
import { FooterData } from "@/lib/types";
import { trackEvent } from "@/lib/gtm";

// Helper to map social links object to array for iteration
const getSocialLinksArray = (socialLinks: FooterApiData['socialLinks']) => {
  const links = [];
  if (socialLinks?.facebook && socialLinks.facebook !== '#' && socialLinks.facebook.trim()) {
    links.push({ name: 'facebook', href: socialLinks.facebook, Icon: Facebook });
  }
  if (socialLinks?.twitter && socialLinks.twitter !== '#' && socialLinks.twitter.trim()) {
    links.push({ name: 'twitter', href: socialLinks.twitter, Icon: Twitter });
  }
  if (socialLinks?.instagram && socialLinks.instagram !== '#' && socialLinks.instagram.trim()) {
    links.push({ name: 'instagram', href: socialLinks.instagram, Icon: Instagram });
  }
  return links;
};

type FooterApiData = {
  logoUrl?: string;
  title?: string;
  description?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  quickLinks?: Array<{
    id: string;
    label: string;
    url: string;
  }>;
  services?: Array<{
    id: string;
    name: string;
    url: string;
  }>;
  contactInfo?: {
    address?: string;
    email?: string;
    phone1?: string;
    phone2?: string;
  };
  copyright?: string;
  designer?: {
    name?: string;
    url?: string;
  };
};

function V1Footer({ footerData }: { footerData: FooterApiData }) {
  const socialLinks = getSocialLinksArray(footerData?.socialLinks);

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto max-w-7xl py-12 md:py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Logo
              logoData={{
                image: footerData?.logoUrl,
                alt: `${footerData?.title || "Company"} Logo`,
              }}
              companyName={footerData?.title}
            />
            <p className="text-sm text-muted-foreground">
              {footerData?.description || "Your trusted healthcare partner"}
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ href, Icon, name }) => (
                <Button
                  key={name}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-primary"
                  asChild
                >
                  <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent.buttonClick(`social_${name}`, 'footer_social_v1')}>
                    <Icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerData?.quickLinks?.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              )) || []}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {footerData?.services?.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.url}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              )) || []}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              {footerData?.contactInfo?.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {footerData.contactInfo.address}
                  </span>
                </li>
              )}
              {footerData?.contactInfo?.phone1 && (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0 text-muted-foreground" />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      const phone = footerData?.contactInfo?.phone1;
                      if (phone) {
                        trackEvent.phoneClick(phone, 'footer_contact_v1');
                        setTimeout(() => window.location.href = `tel:${phone}`, 100);
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer bg-transparent border-0"
                  >
                    {footerData.contactInfo.phone1}
                  </button>
                </li>
              )}
              {footerData?.contactInfo?.phone2 && (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0 text-muted-foreground" />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      const phone = footerData?.contactInfo?.phone2;
                      if (phone) {
                        trackEvent.phoneClick(phone, 'footer_contact_v1');
                        setTimeout(() => window.location.href = `tel:${phone}`, 100);
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer bg-transparent border-0"
                  >
                    {footerData.contactInfo.phone2}
                  </button>
                </li>
              )}
              {footerData?.contactInfo?.email && (
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 shrink-0 text-muted-foreground" />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      const email = footerData?.contactInfo?.email;
                      if (email) {
                        trackEvent.emailClick(email, 'footer_contact_v1');
                        setTimeout(() => window.location.href = `mailto:${email}`, 100);
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer bg-transparent border-0"
                  >
                    {footerData.contactInfo.email}
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-muted/50">
        <div className="container mx-auto max-w-7xl py-4 px-6 text-sm text-muted-foreground flex justify-between items-center">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            {footerData?.copyright ||
              `${footerData?.title || "Company"} (All rights reserved)`}
          </span>
        </div>
      </div>
    </footer>
  );
}

function V2Footer({ footerData }: { footerData: FooterApiData }) {
  const socialLinks = getSocialLinksArray(footerData?.socialLinks);

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="relative h-20">
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-background"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }}
        ></div>
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-secondary"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        ></div>
      </div>
      <div className="container mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo
              className="text-secondary-foreground"
              logoData={{
                image: footerData?.logoUrl,
                alt: `${footerData?.title || "Company"} Logo`,
              }}
              companyName={footerData?.title}
            />
            <p className="mt-4 text-sm text-secondary-foreground/80">
              {footerData?.description || "Dedicated to providing the best skin and healthcare services."}
            </p>
            <div className="flex gap-2 mt-4">
              {socialLinks.map(({ href, Icon, name }) => (
                <button
                  key={name}
                  onClick={() => {
                    trackEvent.buttonClick(`social_${name}`, 'footer_social_v2');
                    window.open(href, '_blank');
                  }}
                  className="h-10 w-10 rounded-md bg-transparent border border-secondary-foreground/20 hover:bg-secondary-foreground/10 text-secondary-foreground flex items-center justify-center cursor-pointer"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-bold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {footerData?.quickLinks?.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-bold">Services</h3>
            <ul className="mt-4 space-y-2">
              {footerData?.services?.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.url}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="font-bold">Contact</h3>
            <ul className="space-y-3 text-sm mt-4 text-secondary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                <span>{footerData?.contactInfo?.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const phone = footerData?.contactInfo?.phone1;
                    if (phone) {
                      trackEvent.phoneClick(phone, 'footer_contact_v2');
                      setTimeout(() => window.location.href = `tel:${phone}`, 100);
                    }
                  }}
                  className="hover:text-secondary-foreground cursor-pointer bg-transparent border-0"
                >
                  {footerData?.contactInfo?.phone1}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const email = footerData?.contactInfo?.email;
                    if (email) {
                      trackEvent.emailClick(email, 'footer_contact_v2');
                      setTimeout(() => window.location.href = `mailto:${email}`, 100);
                    }
                  }}
                  className="hover:text-secondary-foreground cursor-pointer bg-transparent border-0"
                >
                  {footerData?.contactInfo?.email}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-secondary-foreground/20 py-6">
        <div className="container mx-auto max-w-7xl px-6 text-sm text-secondary-foreground/80 flex justify-between items-center">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            {footerData?.copyright ||
              `${footerData?.title || "Company"}. All Rights Reserved.`}
          </span>
        </div>
      </div>
    </footer>
  );
}

function V3Footer({ footerData }: { footerData: FooterApiData }) {
  const socialLinks = getSocialLinksArray(footerData?.socialLinks);

  return (
    <footer className="bg-background border-t">
      <div className="relative h-24">
        <svg
          className="absolute bottom-0 w-full h-full text-background"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            fill="currentColor"
            d="M1200 120L0 120 0 0 1200 0 1200 120z"
            transform="translate(0 0)"
          ></path>
          <path
            d="M1200 0L0 0 0 60 1200 120 1200 0z"
            className="text-secondary/20"
            fill="currentColor"
          ></path>
        </svg>
      </div>
      <div className="container mx-auto max-w-7xl py-12 px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo
              logoData={{
                image: footerData?.logoUrl,
                alt: `${footerData?.title || "Company"} Logo`,
              }}
              companyName={footerData?.title}
            />
            <p className="text-muted-foreground mt-4 text-sm">
              {footerData?.description || "Your premier destination for advanced skincare and holistic healthcare."}
            </p>
            <div className="flex gap-2 mt-4">
              {socialLinks.map(({ href, Icon, name }, index) => (
                <button
                  key={`${name}-${index}`}
                  onClick={() => {
                    trackEvent.buttonClick(`social_${name}`, 'footer_social_v3');
                    window.open(href, '_blank');
                  }}
                  className="h-10 w-10 rounded-md text-muted-foreground hover:bg-muted flex items-center justify-center cursor-pointer bg-transparent border-0"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-foreground">Company</h4>
            <ul className="space-y-2 mt-4">
              {footerData?.quickLinks?.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-foreground">Services</h4>
            <ul className="space-y-2 mt-4">
              {footerData?.services?.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.url}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h4 className="font-semibold text-foreground">Stay Updated</h4>
            <p className="text-muted-foreground mt-4 text-sm">
              Subscribe to our newsletter to get the latest news and offers.
            </p>
            <form className="flex gap-2 mt-4">
              <Input type="email" placeholder="Enter your email" className="h-11 shadow-sm" />
              <Button className="h-11 px-6 font-semibold transition-all duration-300 hover:scale-105 shadow-md">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-sm text-muted-foreground flex justify-between items-center">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            {footerData?.copyright ||
              `${footerData?.title || "Company"}. All Rights Reserved.`}
          </span>
        </div>
      </div>
    </footer>
  );
}

function V4Footer({ footerData }: { footerData: FooterApiData }) {
  return (
    <footer className="relative bg-[#0f172a] text-white pt-20 pb-10 overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[100px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Logo
              logoData={{
                image: footerData?.logoUrl,
                alt: `${footerData?.title || "Company"} Logo`,
              }}
              companyName={footerData?.title}
              className="text-white"
            />
            <p className="text-slate-300 leading-relaxed text-lg">
              {footerData?.description || "Providing world-class healthcare with a personal touch. Your well-being is our commitment."}
            </p>
            <div className="flex gap-4 pt-4">
              {footerData?.socialLinks?.facebook && footerData.socialLinks.facebook !== '#' && footerData.socialLinks.facebook.trim() && (
                <button
                  onClick={() => {
                    const fb = footerData?.socialLinks?.facebook;
                    if (fb) {
                      trackEvent.buttonClick('social_facebook', 'footer_social_v4');
                      window.open(fb, '_blank');
                    }
                  }}
                  className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ring-1 ring-white/20 cursor-pointer border-0">
                  <Facebook className="h-5 w-5" />
                </button>
              )}
              {footerData?.socialLinks?.twitter && footerData.socialLinks.twitter !== '#' && footerData.socialLinks.twitter.trim() && (
                <button
                  onClick={() => {
                    const tw = footerData?.socialLinks?.twitter;
                    if (tw) {
                      trackEvent.buttonClick('social_twitter', 'footer_social_v4');
                      window.open(tw, '_blank');
                    }
                  }}
                  className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ring-1 ring-white/20 cursor-pointer border-0">
                  <Twitter className="h-5 w-5" />
                </button>
              )}
              {footerData?.socialLinks?.instagram && footerData.socialLinks.instagram !== '#' && footerData.socialLinks.instagram.trim() && (
                <button
                  onClick={() => {
                    const ig = footerData?.socialLinks?.instagram;
                    if (ig) {
                      trackEvent.buttonClick('social_instagram', 'footer_social_v4');
                      window.open(ig, '_blank');
                    }
                  }}
                  className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ring-1 ring-white/20 cursor-pointer border-0">
                  <Instagram className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-xl font-bold mb-6 text-white inline-block relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {footerData?.quickLinks?.map((link) => (
                <li key={link.id}>
                  <Link href={link.url} className="text-slate-300 hover:text-primary hover:pl-2 transition-all duration-300 flex items-center gap-2">
                    {link.label}
                  </Link>
                </li>
              )) || []}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xl font-bold mb-6 text-white inline-block relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">
              Services
            </h4>
            <ul className="space-y-4">
              {footerData?.services?.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link href={service.url} className="text-slate-300 hover:text-primary hover:pl-2 transition-all duration-300 flex items-center gap-2">
                    {service.name}
                  </Link>
                </li>
              )) || []}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xl font-bold mb-6 text-white inline-block relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">
              Subscribe
            </h4>
            <p className="text-slate-300 mb-6">
              Join our newsletter for the latest health tips and clinic updates.
            </p>
            <form className="space-y-4">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Email Address"
                  className="bg-white/5 border-white/10 text-white placeholder:text-slate-500 h-12 rounded-lg focus:ring-primary/50 focus:border-primary"
                />
                <Button className="absolute right-1 top-1 h-10 w-10 p-0 rounded-md bg-primary hover:bg-primary/90">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} {footerData?.copyright || footerData?.title || "ClinicPro+"}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterSkeleton() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto max-w-7xl py-12 md:py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </div>
      <div className="bg-muted/50">
        <div className="container mx-auto max-w-7xl py-4 px-6 text-center">
          <Skeleton className="h-4 w-1/3 mx-auto" />
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const { variant } = useVariant();
  const [footerData, setFooterData] = useState<FooterApiData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/home/footer`
        );
        const data = await response.json();
        setFooterData(data.data);
      } catch (error) {
        console.error("Failed to fetch footer data:", error);
        setFooterData({
          title: "ClinicPro+",
          description: "Your Trusted Application for Advance Clinic Management",
          copyright: "All rights reserved",
        });
      }
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || !footerData) {
    return <FooterSkeleton />;
  }

  if (variant === "v4") {
    return <V4Footer footerData={footerData} />;
  }

  return <V1Footer footerData={footerData} />;
}
