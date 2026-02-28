"use client";

import { useState, useEffect } from "react";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import type { Service } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Calendar, CheckCircle, Clock, Star, Users, Award, ShieldCheck, ChevronRight, Sparkles } from "lucide-react";
import { useVariant } from "../variant-provider";
import { buildImageUrl } from "@/utils/buildImageUrl";
import Image from "next/image";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { sanitizeHtml } from "@/lib/sanitize";
import { cn } from "@/lib/utils";

/**
 * V1: Clean, Professional, Trust-focused Layout.
 * Focuses on readability, clear hierarchy, and medical/professional trust.
 */
function V1ServiceDetails({ service }: { service: Service }) {
  const { openModal } = useBookAppointment();
  const router = useTrackedRouter();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4 sm:px-6">
        {/* Navigation */}
        <div className="mb-6">
           <Button
              variant="ghost"
              className="pl-0 hover:bg-transparent hover:text-primary transition-colors group"
              onClick={() => router.back()}
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-base font-medium">Back to Services</span>
            </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Header Section with Image */}
            <div className="space-y-6">
                <div>
                   <Badge variant="secondary" className="mb-3 bg-primary/10 text-primary border-primary/20 rounded-md px-3 py-1">
                      Professional Service
                   </Badge>
                   <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
                    {service.title}
                  </h1>
                </div>

                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-sm border border-border/50">
                  <Image
                    src={buildImageUrl(service.image)}
                    alt={service.alt_text || service.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
            </div>

            {/* Description "Article" Style */}
            <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground prose-img:rounded-xl">
               <div className="flex items-center gap-2 text-primary font-semibold mb-6 not-prose">
                  <Sparkles className="h-5 w-5" />
                  <span>Service Overview</span>
               </div>
               <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.description) }} />
            </div>

             {/* Keywords Section */}
             {service.keywords.length > 0 && (
                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Related Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.keywords.map((keyword, index) => (
                      <Badge 
                        key={index} 
                        className="bg-secondary/50 text-secondary-foreground hover:bg-secondary cursor-default transition-colors px-3 py-1.5 font-normal rounded-full border border-border/50"
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
          </div>

          {/* Sidebar / Sticky Action Area */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-6 z-10">
                
                {/* Booking Card */}
                <div className="bg-card rounded-2xl p-6 shadow-xl shadow-primary/5 border border-border/50 ring-1 ring-primary/5">
                   <h3 className="text-xl font-bold text-foreground mb-4">Book Appointment</h3>
                   <p className="text-muted-foreground mb-6 text-sm">
                      Ready to get started? Schedule your appointment with our specialists today.
                   </p>
                   
                   <div className="bg-primary/5 rounded-lg p-4 mb-6 border border-primary/10">
                      <div className="flex items-center gap-3">
                         <div className="bg-white p-2 rounded-full shadow-sm ring-1 ring-border/50 dark:bg-primary/10">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                         </div>
                         <div>
                            <span className="block text-sm font-semibold text-foreground">Verified & Certified</span>
                            <span className="text-xs text-muted-foreground">Professional Standard Care</span>
                         </div>
                      </div>
                   </div>

                   {service.primaryButton.enabled && (
                    <Button 
                      size="lg" 
                      onClick={() => openModal()}
                      className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      {service.primaryButton.buttonText}
                    </Button>
                  )}
                </div>

                {/* Benefits List */}
                <div className="bg-secondary/20 rounded-2xl p-6 border border-border/50">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                       <Award className="h-5 w-5 text-primary" />
                       Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {service.short_highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/**
 * V4: Immersive, High-Impact, Visual-First Layout.
 * Uses a full-width hero header, overlapping cards, and glassmorphism.
 */
function V4ServiceDetails({ service }: { service: Service }) {
  const { openModal } = useBookAppointment();
  const router = useTrackedRouter();

  return (
    <div className="min-h-screen bg-muted/5 pb-20">
      
      {/* Immersive Hero Header */}
      <div className="relative h-[60vh] min-h-[500px] w-full bg-slate-900 overflow-hidden">
         {/* Background Image */}
         <Image
            src={buildImageUrl(service.image)}
            alt={service.alt_text || service.title}
            fill
            className="object-cover opacity-80"
            priority
         />
         {/* Gradient Overlay */}
         <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/30" />
         
         {/* Hero Content */}
         <div className="absolute inset-0 flex flex-col justify-between container mx-auto px-4 sm:px-6 py-10">
            <nav>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20 hover:text-white"
                onClick={() => router.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </nav>

            <div className="max-w-4xl pb-16 animate-in slide-in-from-bottom-10 fade-in duration-700">
               <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-primary hover:bg-primary text-primary-foreground border-none px-4 py-1.5 text-sm font-medium rounded-full">
                     Premium Service
                  </Badge>
                  <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-white text-xs font-medium">Top Rated</span>
                  </div>
               </div>
               <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4 shadow-black drop-shadow-lg">
                  {service.title}
               </h1>
               <p className="text-xl md:text-2xl text-gray-200 max-w-2xl leading-relaxed shadow-black drop-shadow-md">
                  {service.short_description}
               </p>
            </div>
         </div>
      </div>

      {/* Main Content Overlapping Hero */}
      <div className="container mx-auto px-4 sm:px-6 relative -mt-6">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-8">
               
               {/* Quick Highlights Bar - Simplified */}
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border/50 flex flex-col sm:flex-row sm:items-center justify-around gap-6">
                  <div className="flex items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full ring-1 ring-primary/20">
                        <Users className="h-6 w-6 text-primary" />
                     </div>
                     <div>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Suitable For</p>
                        <p className="font-semibold text-foreground text-lg">All Ages</p>
                     </div>
                  </div>
                  <div className="w-px h-12 bg-border hidden sm:block" />
                  <div className="flex items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full ring-1 ring-primary/20">
                        <Award className="h-6 w-6 text-primary" />
                     </div>
                     <div>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Quality</p>
                        <p className="font-semibold text-foreground text-lg">Premium</p>
                     </div>
                  </div>
              </div>

               {/* Description Card */}
               <Card className="border-0 shadow-lg overflow-hidden bg-card/80 backdrop-blur-sm">
                  <CardHeader className="border-b border-border/50 bg-secondary/20">
                     <CardTitle className="flex items-center gap-2 text-xl">
                        <Sparkles className="h-5 w-5 text-primary" />
                        About this Service
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8">
                     <div 
                        className="prose prose-lg max-w-none prose-p:text-muted-foreground prose-headings:text-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-img:rounded-2xl prose-img:shadow-md"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.description) }}
                     />
                  </CardContent>
               </Card>
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4 space-y-6">
                
                {/* Main CTA Card */}
                <Card className="sticky top-28 border-0 shadow-2xl bg-gradient-to-b from-card to-muted/20 overflow-hidden ring-1 ring-border/50 z-10">
                   <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary/80 to-primary" />
                   <CardContent className="p-8 space-y-8">
                      <div className="text-center space-y-3">
                         <h3 className="text-2xl font-bold text-foreground">Ready to Proceed?</h3>
                         <p className="text-muted-foreground text-sm max-w-[250px] mx-auto">
                            Secure your consultation with our expert team today.
                         </p>
                      </div>

                      {service.primaryButton.enabled && (
                          <Button 
                            size="lg" 
                            onClick={() => openModal()}
                            className="w-full h-14 text-lg font-bold shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 rounded-xl"
                          >
                            <Calendar className="mr-2 h-5 w-5" />
                            {service.primaryButton.buttonText}
                          </Button>
                      )}

                      <div className="space-y-4 pt-4">
                         <div className="flex items-center gap-3 text-sm text-muted-foreground bg-secondary/30 p-3 rounded-lg border border-border/50">
                            <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                            <span>Professional & Verified Services</span>
                         </div>
                      </div>

                      <div className="pt-6 border-t border-border/50">
                         <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-4">Highlights</h4>
                         <ul className="space-y-3">
                            {service.short_highlights.map((highlight, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <div className="mt-1 bg-primary/10 p-1 rounded-full">
                                    <CheckCircle className="h-3 w-3 text-primary" />
                                </div>
                                <span className="text-sm font-medium text-foreground/80 leading-snug">{highlight}</span>
                              </li>
                            ))}
                         </ul>
                      </div>
                   </CardContent>
                </Card>

                {/* Tags Cloud */}
                {service.keywords.length > 0 && (
                  <div className="bg-card/50 rounded-xl p-6 border border-border/50 backdrop-blur-sm">
                     <p className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                        <Star className="h-4 w-4" />
                        Related
                     </p>
                     <div className="flex flex-wrap gap-2">
                        {service.keywords.map((keyword, index) => (
                           <span key={index} className="text-xs font-medium px-2 py-1 bg-secondary rounded text-secondary-foreground border border-border/50">
                              #{keyword}
                           </span>
                        ))}
                     </div>
                  </div>
                )}
            </div>

         </div>
      </div>
    </div>
  );
}

export function ServiceDetails({ service }: { service: Service }) {
  const { variant } = useVariant();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Allow forcing a variant for testing if needed, but primarily respect context
  switch (variant) {
    case "v4":
      return <V4ServiceDetails service={service} />;
    default:
      return <V1ServiceDetails service={service} />;
  }
}