
"use client";

import { useEffect, useState } from "react";
import type { FaqItem } from "@/lib/types";
import { getFaqItems } from "@/lib/api";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useVariant } from "@/components/variant-provider";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function V1FaqPage({ items }: { items: FaqItem[] }) {
  return (
    <div className="py-12 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our services, appointments, and policies.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full bg-card p-4 sm:p-8 rounded-lg shadow-md">
          {items.map(item => (
            <AccordionItem value={item.id} key={item.id}>
              <AccordionTrigger className="text-lg text-left hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-4">
            Can't find the answer you're looking for? Our friendly team is here to help.
          </p>
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function V2FaqPage({ items }: { items: FaqItem[] }) {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl font-bold font-headline text-primary sm:text-5xl">Questions & Answers</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Your questions, answered. Find the information you need about our clinic and services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                {items.slice(0, Math.ceil(items.length / 2)).map(item => (
                     <Card key={item.id} className="shadow-md hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-2">{item.question}</h3>
                            <p className="text-muted-foreground">{item.answer}</p>
                        </CardContent>
                     </Card>
                ))}
            </div>
            <div className="space-y-4">
                {items.slice(Math.ceil(items.length / 2)).map(item => (
                     <Card key={item.id} className="shadow-md hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-2">{item.question}</h3>
                            <p className="text-muted-foreground">{item.answer}</p>
                        </CardContent>
                     </Card>
                ))}
            </div>
        </div>
        
         <Card className="mt-16 bg-secondary/50 border-primary/20 border-l-4">
          <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Can't find your answer?</h3>
              <p className="text-muted-foreground mt-1">Get in touch with our team for more information.</p>
            </div>
            <Button asChild size="lg">
              <Link href="/contact">Contact Us Now <ChevronRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function V3FaqPage({ items }: { items: FaqItem[] }) {
    return (
        <div className="bg-background py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
                <div className="mx-auto max-w-4xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-primary">FAQ</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
                        Frequently asked questions
                    </p>
                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        Everything you need to know about our clinic, procedures, and patient care. If you have other questions, feel free to reach out.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {items.map((faq) => (
                            <div key={faq.id} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                                    <HelpCircle className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                                    {faq.question}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                                    <p className="flex-auto">{faq.answer}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}

function FaqPageSkeleton() {
    return (
        <div className="container mx-auto max-w-4xl py-12 md:py-24 px-4">
            <div className="text-center mb-12">
                <Skeleton className="h-12 w-2/3 mx-auto" />
                <Skeleton className="h-6 w-full max-w-2xl mt-4 mx-auto" />
            </div>
            <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                     <Skeleton key={i} className="h-20 w-full rounded-lg" />
                ))}
            </div>
        </div>
    )
}

export default function FaqPageClient() {
  const { variant } = useVariant();
  const [items, setItems] = useState<FaqItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const faqItemsData = await getFaqItems();
      setItems(faqItemsData.data);
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || items.length === 0) {
    return <FaqPageSkeleton />;
  }

  switch (variant) {
    case 'v2':
      return <V2FaqPage items={items} />;
    case 'v3':
      return <V3FaqPage items={items} />;
    default:
      return <V1FaqPage items={items} />;
  }
}
