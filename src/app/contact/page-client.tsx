"use client";

import { useEffect, useState } from "react";
import { getContactInfo, getContactForm, getContactHeader, getTopbarData } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone, Send, User, MessageSquare } from "lucide-react";
import { useVariant } from "@/components/variant-provider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface ContactPageData {
  header: { heading: string; description: string };
  info: { address: string; phone: string; email: string };
  form: { heading: string; description: string };
  mapUrl: string;
}

function ContactPageSkeleton() {
  return (
    <div className="container mx-auto max-w-6xl py-12 px-4">
      <Skeleton className="h-10 w-1/3 mx-auto" />
      <Skeleton className="h-4 w-1/2 mx-auto mt-2" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        <Skeleton className="h-[400px] w-full rounded-xl md:col-span-1" />
        <Skeleton className="h-[400px] w-full rounded-xl md:col-span-2" />
      </div>
    </div>
  );
}

export default function ContactPageClient() {
  const { variant } = useVariant();
  const [data, setData] = useState<ContactPageData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [infoRes, formRes, headerRes, topbarRes] = await Promise.all([
          getContactInfo(),
          getContactForm(),
          getContactHeader(),
          getTopbarData()
        ]);
        
        setData({
          header: {
            heading: headerRes.data.heading || "Contact Us",
            description: headerRes.data.description || "We'd love to hear from you."
          },
          info: {
            address: infoRes.data.address || "",
            phone: infoRes.data.phones?.[0]?.number || "",
            email: infoRes.data.emails?.[0]?.email || "",
          },
          form: {
            heading: formRes.data.heading || "Get in Touch",
            description: formRes.data.description || "Send us a message."
          },
          mapUrl: topbarRes.data?.mapUrl || ''
        });
      } catch (error) {
        console.error("Failed to fetch contact data:", error);
      }
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || !data) {
    return <ContactPageSkeleton />;
  }

  return (
    <div className="bg-background py-10 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground font-headline mb-4">
            {data.header.heading}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {data.header.description}
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="md:col-span-12 lg:col-span-4 h-full">
            <Card className="shadow-sm border-muted h-full flex flex-col">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/20">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6 flex-1 flex flex-col">
                <div className="space-y-4 shrink-0">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">Visit Us</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed mt-0.5 whitespace-pre-line">{data.info.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">Call Us</h4>
                      <p className="text-muted-foreground text-xs mt-0.5">{data.info.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">Email Us</h4>
                      <p className="text-muted-foreground text-xs mt-0.5">{data.info.email}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 min-h-[200px] w-full rounded-md overflow-hidden border border-border bg-muted mt-4">
                  <iframe
                    src={data.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-12 lg:col-span-8 h-full">
            <Card className="shadow-lg border-muted/60 h-full flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold">{data.form.heading}</CardTitle>
                <p className="text-sm text-muted-foreground">{data.form.description}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <form className="space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">First Name</label>
                        <Input placeholder="John" className="h-10" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Last Name</label>
                        <Input placeholder="Doe" className="h-10" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Email</label>
                        <Input type="email" placeholder="john@example.com" className="h-10" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Phone</label>
                        <Input type="tel" placeholder="+1 (555) 000-0000" className="h-10" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Message</label>
                      <Textarea placeholder="How can we help you?" rows={6} className="resize-none min-h-[150px]" />
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full font-semibold mt-4 h-11">
                    Send Message <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
