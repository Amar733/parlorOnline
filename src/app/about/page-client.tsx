"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, Target, Users, Eye, Heart, Award, TrendingUp, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { ActionButton } from "@/components/action-button";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { useEffect, useState } from "react";
import { NewAboutData } from "@/lib/types";
import { API_BASE_URL } from "@/lib/config";

function NewAboutSkeleton() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Skeleton */}
            <section className="bg-primary/5 py-24 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-8 text-center">
                        <Skeleton className="h-16 w-3/4 mx-auto" />      
                        <Skeleton className="h-12 w-1/2 mx-auto" />
                        <div className="flex justify-center gap-4">
                            <Skeleton className="h-14 w-48 rounded-xl" />
                            <Skeleton className="h-14 w-48 rounded-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* About Skeleton */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                        <div className="space-y-6">
                            <Skeleton className="h-12 w-2/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                        <Skeleton className="h-96 w-full rounded-3xl" />
                    </div>
                </div>
            </section>

            {/* Services Skeleton */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <Skeleton className="h-12 w-1/3 mx-auto mb-12" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <Card key={i} className="p-8 space-y-4">
                                <Skeleton className="h-16 w-16 mx-auto rounded-2xl" />
                                <Skeleton className="h-8 w-2/3 mx-auto" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default function AboutPageClient({ initialData }: { initialData?: NewAboutData }) {
    const [pageData, setPageData] = useState<NewAboutData | null>(initialData || null);

    useEffect(() => {
        if (!initialData) {
            fetch(`${API_BASE_URL}/home/newAbout`)
                .then(res => res.json())
                .then(res => setPageData(res.data))
                .catch(err => console.error("Error fetching about data:", err));
        }
    }, [initialData]);

    if (!pageData) return <NewAboutSkeleton />;

    if (!pageData?.isEnable) return null;

    const { hero, about, whatWeDo, teams, missionVision, coreValues, cta, stats } = pageData;
    

    return (
        <div className="min-h-screen bg-gradient-to-b from-secondary/20 to-background">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent/20 text-white py-24 md:py-32">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.15),transparent_60%)]" />
                <div className="absolute top-10 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <h1
                            className="text-center text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight tracking-tight drop-shadow-lg"
                            dangerouslySetInnerHTML={{ __html: hero.heading.html }}
                        />

                        <div className="max-w-3xl mx-auto mb-10">
                            <p
                                className="text-center text-xl md:text-2xl lg:text-3xl mb-10 text-white/90 leading-relaxed font-light"
                                dangerouslySetInnerHTML={{ __html: hero.subheading.html }}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            {hero.cta.primary.enabled && (
                                <ActionButton
                                    button={{
                                        enabled: hero.cta.primary.enabled,
                                        buttonText: hero.cta.primary.text,
                                        chooseModuleToOpen: hero.cta.primary.chooseModuleToOpen || 'appointment'
                                    }}
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 py-4 h-auto shadow-xl hover:shadow-accent/40 hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                                />
                            )}
                            {hero.cta.secondary.enabled && (
                                <ActionButton
                                    button={{
                                        enabled: hero.cta.secondary.enabled,
                                        buttonText: hero.cta.secondary.text,
                                        chooseModuleToOpen: hero.cta.secondary.chooseModuleToOpen || 'email'
                                    }}
                                    variant="outline"
                                    className="border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-base px-8 py-4 h-auto hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                                />
                            )}
                            {hero.cta.tertiary?.enabled && (
                                <ActionButton
                                    button={{
                                        enabled: hero.cta.tertiary.enabled,
                                        buttonText: hero.cta.tertiary.text,
                                        chooseModuleToOpen: hero.cta.tertiary.chooseModuleToOpen || 'call'
                                    }}
                                    variant="outline"
                                    className="border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-base px-8 py-4 h-auto hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 md:py-24 bg-gradient-to-b from-muted/50 to-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto mb-16">
                        <div className="text-center mb-12">
                            <h2
                                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6"
                                dangerouslySetInnerHTML={{ __html: about.heading.html }}
                            />
                            <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <div
                                    className="text-muted-foreground text-xl leading-relaxed prose prose-orange max-w-none"
                                    dangerouslySetInnerHTML={{ __html: about.description.html }}
                                />
                            </div>
                            <div className="flex justify-center">
                                <div className="relative w-full max-w-md h-96 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-primary/10 hover:ring-primary/30 transition-all duration-500 hover:scale-105">
                                    <img
                                        src={buildImageUrl(about.image)}
                                        alt="Clinic company background illustration"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* What We Do Section */}
                    <div className="mt-20">
                        <div className="text-center mb-12">
                            <h2
                                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6"
                                dangerouslySetInnerHTML={{ __html: whatWeDo.heading.html }}
                            />
                            <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></div>
                            <p
                                className="text-muted-foreground text-xl max-w-3xl mx-auto"
                                dangerouslySetInnerHTML={{ __html: whatWeDo.subheading.html }}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {whatWeDo.services.map((service, index) => (
                                <Card key={index} className="group p-8 text-center border-2 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-background to-muted/30">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative">
                                        <Image src={buildImageUrl(service.icon)} alt="service-icon" fill sizes="80px" className="object-contain p-2" />
                                    </div>
                                    <h3
                                        className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors"
                                        dangerouslySetInnerHTML={{ __html: service.title.html }}
                                    />
                                    <div
                                        className="text-muted-foreground text-lg leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: service.description.html }}
                                    />
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Our Team Section */}
                    <div className="mt-24">
                        <div className="text-center mb-12">
                            <h2
                                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6"
                                dangerouslySetInnerHTML={{ __html: teams.heading.html }}
                            />
                            <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {teams.list.map((team, index) => (
                                <Card key={index} className="group overflow-hidden border-2 hover:border-primary hover:shadow-xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 p-0 bg-gradient-to-br from-background to-muted/20">
                                    <div className="relative h-64 w-full">
                                        <img
                                            src={buildImageUrl(team.image)}
                                            alt="team-member"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                    </div>
                                    <div className="p-6">
                                        <h3
                                            className="text-xl font-bold mb-3 group-hover:text-primary transition-colors"
                                            dangerouslySetInnerHTML={{ __html: team.title.html }}
                                        />
                                        <div
                                            className="text-muted-foreground leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: team.description.html }}
                                        />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-20 md:py-24 bg-gradient-to-b from-background to-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                        <Card className="group p-10 border-2 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-primary/5 via-background to-primary/10">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                <Eye className="h-10 w-10 text-primary" />
                            </div>
                            <h3
                                className="text-3xl font-extrabold mb-6 group-hover:text-primary transition-colors"
                                dangerouslySetInnerHTML={{ __html: missionVision.vision.title.html }}
                            />
                            <div
                                className="text-muted-foreground text-xl leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: missionVision.vision.description.html }}
                            />
                        </Card>

                        <Card className="group p-10 border-2 hover:border-accent hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-accent/5 via-background to-accent/10">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                <Heart className="h-10 w-10 text-accent" />
                            </div>
                            <h3
                                className="text-3xl font-extrabold mb-6 group-hover:text-accent transition-colors"
                                dangerouslySetInnerHTML={{ __html: missionVision.mission.title.html }}
                            />
                            <div
                                className="text-muted-foreground text-xl leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: missionVision.mission.description.html }}
                            />
                        </Card>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-20 md:py-24 bg-gradient-to-b from-muted/50 to-background">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2
                            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6"
                            dangerouslySetInnerHTML={{ __html: coreValues.heading.html }}
                        />
                        <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
                        {coreValues.list.map((value, index) => (
                            <Card key={index} className="group overflow-hidden border-2 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-3 p-0 bg-gradient-to-br from-background to-muted/30">
                                <div className="relative h-56 w-full">
                                    <img
                                        src={buildImageUrl(value.image)}
                                        alt="Core value illustration"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3
                                            className="text-2xl font-extrabold text-white drop-shadow-lg"
                                            dangerouslySetInnerHTML={{ __html: value.title.html }}
                                        />
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                                        <img src={buildImageUrl(value.icon)} alt="value-icon" className="w-16 h-16 object-contain" />
                                    </div>
                                    <div
                                        className="text-muted-foreground text-center text-lg leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: value.description.html }}
                                    />
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-24 md:py-32 bg-gradient-to-br from-primary via-primary/95 to-accent text-white overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg"
                        dangerouslySetInnerHTML={{ __html: cta.heading.html }}
                    />
                    <p
                        className="text-2xl md:text-3xl mb-12 text-white/95 font-light max-w-4xl mx-auto"
                        dangerouslySetInnerHTML={{ __html: cta.subheading.html }}
                    />
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        {cta.buttons.primary.enabled && (
                            <ActionButton
                                button={{
                                    enabled: cta.buttons.primary.enabled,
                                    buttonText: cta.buttons.primary.text,
                                    chooseModuleToOpen: cta.buttons.primary.chooseModuleToOpen
                                }}
                                className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 py-4 h-auto shadow-xl hover:shadow-accent/40 hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                            />
                        )}
                        {cta.buttons.secondary.enabled && (
                            <ActionButton
                                button={{
                                    enabled: cta.buttons.secondary.enabled,
                                    buttonText: cta.buttons.secondary.text,
                                    chooseModuleToOpen: cta.buttons.secondary.chooseModuleToOpen
                                }}
                                variant="outline"
                                className="border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-base px-8 py-4 h-auto hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                            />
                        )}
                        {cta.buttons.tertiary?.enabled && (
                            <ActionButton
                                button={{
                                    enabled: cta.buttons.tertiary.enabled,
                                    buttonText: cta.buttons.tertiary.text,
                                    chooseModuleToOpen: cta.buttons.tertiary.chooseModuleToOpen
                                }}
                                variant="outline"
                                className="border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-base px-8 py-4 h-auto hover:scale-105 transition-all duration-300 font-bold rounded-xl min-w-[200px]"
                            />
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
