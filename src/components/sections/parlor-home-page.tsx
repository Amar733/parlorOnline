"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { getHero } from "@/lib/api";

// Define TypeScript interfaces for better type safety
interface HeroStat {
  value: string;
  label: string;
  icon: string;
}

interface HeroItem {
  id: number;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  services: string[];
  priceRange: string;
}

interface HeroData {
  section: string;
  stats: HeroStat[];
  data: HeroItem[];
}

interface ApiResponse {
  page: string;
  section: string;
  data: HeroData;
}

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch hero data from API
  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        // Call getHero API which returns the exact same structure as pageData
        const response: ApiResponse = await getHero();
        
        // The API returns data in the same format as pageData
        // response.data contains the hero section data with stats and data array
        setHeroData(response.data);
      } catch (error) {
        console.error("Failed to fetch hero data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  // Auto-rotate hero items every 4 seconds
  useEffect(() => {
    if (!heroData?.data) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroData.data.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [heroData]);

  // Show loading state while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // Don't render if no data is available
  if (!heroData?.data || heroData.data.length === 0) {
    return null;
  }

  const currentHero = heroData.data[currentIndex];
  const stats = heroData.stats;

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image with Zoom Animation */}
        <div className="absolute inset-0 z-0">
          {currentHero?.image && (
            <Image
              key={currentIndex}
              src={currentHero.image.replace(/^["']+|["']+$/g, '').trim()}
              alt={currentHero?.imageAlt || "Hero image"}
              fill
              className="object-cover animate-in zoom-in-105 duration-1000"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 h-full flex items-center pt-[40vh]">
          <div className="max-w-4xl mx-auto text-center w-full">
            {/* Title with Fade Animation */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {currentHero?.title}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-300 mt-2">
                  {currentHero?.titleHighlight}
                </span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              {currentHero?.description}
            </p>
            
            {/* Services & Price Range */}
            <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <h3 className="text-sm font-semibold text-rose-300 uppercase tracking-wider mb-4">Featured Services</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {currentHero?.services.map((service, idx) => (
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
                  {currentHero?.priceRange}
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
              {stats.map((stat, index) => (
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
              {heroData.data.map((_, idx) => (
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