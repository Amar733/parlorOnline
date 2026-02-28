"use client";

import { useState, useEffect } from "react";
import type { FaqItem, FaqHeader } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { getFaqHeader } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import {
  Search,
  MessageCircle,
  Clock,
  Users,
  HelpCircle,
  Calendar,
} from "lucide-react";
import { useVariant } from "../variant-provider";
import Image from "next/image";
import { BASE_URL } from "@/lib/config";
import { sanitizeHtml } from "@/lib/sanitize";

function V1FaqSection({
  items,
  headerData,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  getCategory,
  filteredItems,
}: any) {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            FAQ
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline leading-tight" dangerouslySetInnerHTML={{ __html: sanitizeHtml(headerData.title) }} />
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: sanitizeHtml(headerData.subtitle) }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <Image
                src={
                  headerData?.image
                    ? `${BASE_URL}${headerData.image}`
                    : "https://media.istockphoto.com/id/1213007232/vector/ask-the-doctor-doctor-medical-professional-is-standing-in-front-of-a-question-mark-simply.jpg?s=612x612&w=0&k=20&c=k-E_i79kSTrORT5IORnNIiNRQvsuKIdhqYBbmzaV4j8="
                }
                alt="Healthcare professional answering questions"
                width={600}
                height={600}
                className="w-full h-[600px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          <div className="h-[600px] flex flex-col space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 text-base"
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {categories.map((category: any) => {
                const Icon = category.icon;
                return (
                  <Badge
                    key={category.id}
                    variant={
                      selectedCategory === category.id ? "default" : "outline"
                    }
                    className="cursor-pointer px-3 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <Icon className="h-3 w-3 mr-1" />
                    {category.label}
                  </Badge>
                );
              })}
            </div>

            <div className="flex-1 overflow-auto">
              {filteredItems.length > 0 ? (
                <Accordion
                  type="single"
                  collapsible
                  className="w-full space-y-3"
                >
                  {filteredItems.map((item: any) => (
                    <AccordionItem
                      value={item.id}
                      key={item.id}
                      className="border rounded-xl px-4 sm:px-6 bg-background/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow"
                    >
                      <AccordionTrigger className="text-base sm:text-lg text-left py-4 sm:py-5 hover:no-underline font-normal">
                        <div className="flex items-start gap-3">
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {getCategory(item.question)}
                          </Badge>
                          <span dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.question) }} />
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-sm sm:text-base text-muted-foreground pb-4 sm:pb-5 leading-relaxed pl-12">
                        <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.answer) }} />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    No questions found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or category filter.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function V4FaqSection({
  items,
  headerData,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  getCategory,
  filteredItems,
}: any) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/10 to-primary/5">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <HelpCircle className="h-4 w-4" />
            <span>Updated {currentTime.toLocaleDateString()}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground mb-4" dangerouslySetInnerHTML={{ __html: sanitizeHtml(headerData.title) }} />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: sanitizeHtml(headerData.subtitle) }} />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <div className="bg-card border rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-normal mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Quick Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Total Questions
                    </span>
                    <span className="font-bold text-primary">
                      {items.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Current Time
                    </span>
                    <span className="font-bold text-primary">
                      {currentTime.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Available 24/7
                    </span>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs font-medium text-green-600">
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block">
                <Image
                  src={
                    headerData?.image
                      ? `${BASE_URL}${headerData.image}`
                      : "https://media.istockphoto.com/id/1213007232/vector/ask-the-doctor-doctor-medical-professional-is-standing-in-front-of-a-question-mark-simply.jpg?s=612x612&w=0&k=20&c=k-E_i79kSTrORT5IORnNIiNRQvsuKIdhqYBbmzaV4j8="
                  }
                  alt="Healthcare professional answering questions"
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border rounded-xl p-6 shadow-lg">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search our knowledge base..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-4 text-base border-0 bg-muted/50"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((category: any) => {
                  const Icon = category.icon;
                  return (
                    <Badge
                      key={category.id}
                      variant={
                        selectedCategory === category.id ? "default" : "outline"
                      }
                      className="cursor-pointer px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {category.label}
                    </Badge>
                  );
                })}
              </div>
            </div>

            {filteredItems.length > 0 ? (
              <Accordion type="single" collapsible className="w-full space-y-4">
                {filteredItems.map((item: any, index: number) => (
                  <AccordionItem
                    value={item.id}
                    key={item.id}
                    className="border-0 rounded-xl bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <AccordionTrigger className="text-lg text-left px-6 py-5 hover:no-underline font-normal group">
                      <div className="flex items-start gap-4 w-full">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-xs font-bold text-primary">
                            {index + 1}
                          </span>
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs">
                              {getCategory(item.question)}
                            </Badge>
                          </div>
                          <span className="group-hover:text-primary transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.question) }} />
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground px-6 pb-6 leading-relaxed pl-18">
                      <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.answer) }} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-center py-12 bg-card border rounded-xl">
                <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-normal mb-2">
                  No questions found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or category filter.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const faqCategories = [
  { id: "all", label: "All Questions", icon: MessageCircle },
  { id: "appointments", label: "Appointments", icon: Clock },
  { id: "services", label: "Services", icon: Users },
  { id: "general", label: "General", icon: MessageCircle },
];

const getFaqCategory = (question: string) => {
  if (
    question.toLowerCase().includes("appointment") ||
    question.toLowerCase().includes("book")
  )
    return "appointments";
  if (
    question.toLowerCase().includes("service") ||
    question.toLowerCase().includes("treatment")
  )
    return "services";
  return "general";
};

export function FaqSection({ items }: { items: FaqItem[] }) {
  const { variant } = useVariant();
  const [headerData, setHeaderData] = useState<FaqHeader | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [mounted, setMounted] = useState(false);
  const safeItems = Array.isArray(items) ? items : [];

  useEffect(() => {
    setMounted(true);
    async function fetchHeaderData() {
      const data = await getFaqHeader();
      setHeaderData(data.data);
    }
    fetchHeaderData();
  }, []);

  const filteredItems = safeItems.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      getFaqCategory(item.question) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (!mounted || safeItems.length === 0 || !headerData || headerData.isEnable === false) {
    return null;
  }

  // Filter categories that have data
  const availableCategories = faqCategories.filter((category) => {
    if (category.id === "all") return true;
    return safeItems.some((item) => getFaqCategory(item.question) === category.id);
  });

  const commonProps = {
    items,
    headerData,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories: availableCategories,
    getCategory: getFaqCategory,
    filteredItems,
  };

  switch (variant) {
    case "v4":
      return <V4FaqSection {...commonProps} />;
    default:
      return <V1FaqSection {...commonProps} />;
  }
}
