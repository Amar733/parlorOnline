"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const pageData = {
  page: "home",
  section: "hero",
  data: 
    {
      section: "heroSection",
      stats: [
        { value: "15+", label: "Years Experience", icon: "⭐" },
        { value: "50K+", label: "Happy Clients", icon: "👥" },
        { value: "100%", label: "Satisfaction", icon: "✨" }
      ],
      data: [
  {
    id: 1,
    title: "Where Beauty Meets",
    titleHighlight: "Perfection",
    description: "Transform your look with our expert stylists. From trendy haircuts to flawless makeup, we create stunning styles that reflect your unique personality.",
    image: "https://images.unsplash.com/photo-1560066984-13812b0c9d18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Luxury salon interior with stylist working",
    services: ["Hair Styling", "Facial Treatments", "Makeup Artistry"],
    priceRange: "$$ - $$$"
  },
  {
    id: 2,
    title: "Transform Your Look",
    titleHighlight: "Today",
    description: "Get salon-perfect hair color and treatments. Our certified colorists use premium products to give you vibrant, long-lasting results that turn heads.",
    image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Professional hair styling session",
    services: ["Hair Coloring", "Keratin Treatment", "Bridal Makeup"],
    priceRange: "$$$ - $$$$"
  },
  {
    id: 3,
    title: "Your Beauty",
    titleHighlight: "Journey Starts Here",
    description: "Pamper yourself with our luxurious spa treatments. Relax with rejuvenating facials, perfect nails, and glowing skin care in our serene atmosphere.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Luxurious spa treatment room",
    services: ["Spa Packages", "Manicure/Pedicure", "Skincare"],
    priceRange: "$$ - $$$"
  },
  {
    id: 4,
    title: "Luxury Redefined",
    titleHighlight: "Elegance Elevated",
    description: "Indulge in our signature salon experiences. From luxury hair spa treatments to complete bridal makeovers, we make your special moments unforgettable.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Elegant salon chair and mirror setup",
    services: ["Luxury Hair Spa", "Bridal Packages", "Anti-aging Treatments"],
    priceRange: "$$$$"
  },
  {
    id: 5,
    title: "Natural Beauty",
    titleHighlight: "Organic Excellence",
    description: "Choose eco-friendly beauty at our organic salon. We use 100% natural, chemical-free products for healthy hair coloring, facials, and herbal treatments.",
    image: "https://images.unsplash.com/photo-1600948836101-f9ff52f7c7ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Organic beauty products display",
    services: ["Organic Hair Color", "Natural Facials", "Herbal Treatments"],
    priceRange: "$$ - $$$"
  },
  {
    id: 6,
    title: "Men's Grooming",
    titleHighlight: "Sharp & Stylish",
    description: "Gentlemen's grooming at its finest. Experience classic barbering with modern style - precision haircuts, beard sculpting, and traditional hot towel shaves.",
    image: "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Men's barbershop service",
    services: ["Haircuts", "Beard Styling", "Hot Towel Shave"],
    priceRange: "$ - $$$"
  }
]
    }
   
};

const heroSection = pageData.data;
const heroDataArray = heroSection?.data || [];
const commonStats = heroSection?.stats || [];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroDataArray.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const heroData = heroDataArray[currentIndex];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image with Zoom Animation */}
        <div className="absolute inset-0 z-0">
          <Image
            key={currentIndex}
            src={heroData?.image || ""}
            alt={heroData?.imageAlt || ""}
            fill
            className="object-cover animate-in zoom-in-105 duration-1000"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 h-full flex items-center pt-[40vh]">
          <div className="max-w-4xl mx-auto text-center w-full">
            {/* Title with Fade Animation */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {heroData?.title}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-300 mt-2">
                  {heroData?.titleHighlight}
                </span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              {heroData?.description}
            </p>
            
            {/* Services & Price Range */}
            <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <h3 className="text-sm font-semibold text-rose-300 uppercase tracking-wider mb-4">Featured Services</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {heroData?.services.map((service, idx) => (
                  <span 
                    key={idx} 
                    className="group relative px-6 py-3 bg-gradient-to-r from-white/15 to-white/10 backdrop-blur-lg border-2 border-white/30 rounded-xl text-base font-semibold text-white hover:from-rose-500/40 hover:to-pink-500/40 hover:border-rose-300/50 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-rose-500/30 cursor-pointer"
                  >
                    <span className="relative z-10">{service}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-400/0 to-pink-400/0 group-hover:from-rose-400/20 group-hover:to-pink-400/20 rounded-xl transition-all duration-300" />
                  </span>
                ))}
              </div>
              <div className="mt-4">
                <span className="inline-block px-5 py-2.5 bg-gradient-to-r from-rose-500/40 to-pink-500/40 backdrop-blur-md border-2 border-rose-300/50 rounded-full text-base text-rose-100 font-bold shadow-lg shadow-rose-500/30">
                  {heroData?.priceRange}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white border-0 shadow-lg shadow-rose-500/50 hover:shadow-xl hover:shadow-rose-500/60 transition-all duration-300 hover:scale-105"
              >
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm hover:scale-105 transition-all duration-300"
              >
                View Services
              </Button>
            </div>
            
            {/* Stats with Glass Effect */}
            <div className="grid grid-cols-3 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
              {commonStats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-200 mb-2">
                    {stat.icon} {stat.value}
                  </div>
                  <div className="text-sm text-gray-300 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Rotation Indicator */}
            <div className="flex gap-2 justify-center animate-in fade-in duration-700 delay-1000">
              {heroDataArray.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 hover:scale-110 ${
                    idx === currentIndex 
                      ? "w-12 bg-gradient-to-r from-rose-400 to-pink-300 shadow-lg shadow-rose-400/50" 
                      : "w-2 bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}