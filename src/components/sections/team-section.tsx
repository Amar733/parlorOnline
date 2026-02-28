"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import type { TeamMember, TeamHeader } from "@/lib/types";
import { useVariant } from "../variant-provider";
import { Card, CardContent } from "../ui/card";
import { ActionButton } from "../action-button";
import { Clock, Award } from "lucide-react";

import { getTeamHeader } from "@/lib/api";
import { Skeleton } from "../ui/skeleton";
import { buildImageUrl } from "@/utils/buildImageUrl";

const V1TeamSection = ({
  members,
  heading,
}: {
  members: TeamMember[];
  heading: TeamHeader;
}) => {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-gradient-to-br from-background to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground font-headline">
            {heading.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10 md:mt-12">
          {members.map((member) => (
            <Card
              key={member.id}
              className="group text-center shadow-xl sm:hover:shadow-2xl transition-all duration-500 sm:hover:-translate-y-3 sm:hover:rotate-1 border-0 bg-gradient-to-br from-card to-card/80 rounded-2xl overflow-hidden"
            >
              <CardContent className="p-3 sm:p-6 relative">
                <div className="absolute -top-2 -right-2 w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-primary/20 to-primary/40 rounded-full blur-xl opacity-60 sm:group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative">
                  <Image
                    src={buildImageUrl(member.image)}
                    alt={`Photo of ${member.name}`}
                    data-ai-hint="doctor portrait"
                    width={120}
                    height={120}
                    className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full mx-auto mb-3 sm:mb-4 border-3 sm:border-4 border-primary/20 object-cover shadow-lg sm:group-hover:scale-110 sm:group-hover:border-primary/40 transition-all duration-500"
                  />
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-primary text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold shadow-lg">
                    Expert
                  </div>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-normal leading-tight mt-2 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="text-primary font-semibold text-xs sm:text-xs md:text-sm mt-1 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {member.role}
                  </p>
                )}
                <p className="text-foreground/80 text-sm sm:text-base mt-2 leading-relaxed line-clamp-3 sm:line-clamp-2">
                  {member.short_description}
                </p>
                <div className="mt-3 sm:mt-4">
                  {member.primaryButton?.enabled && (
                    <ActionButton
                      button={{
                        ...member.primaryButton,
                        url: member.primaryButton.chooseModuleToOpen === "services" ? `/team/${member.slug}` : undefined
                      }}
                      variant="outline"
                      size="sm"
                      className="w-full border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 rounded-full font-medium text-xs sm:text-sm"
                    />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const V2TeamSection = ({
  members,
  heading,
}: {
  members: TeamMember[];
  heading: TeamHeader;
}) => {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-headline text-primary leading-tight">
            {heading.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          {members.map((member, index) => (
            <Card
              key={member.id}
              className="group overflow-hidden rounded-2xl shadow-lg sm:hover:shadow-2xl bg-card border-0 transition-all duration-500 sm:hover:-translate-y-2"
            >
              <CardContent className="p-0 text-center">
                <div className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} sm:block h-full`}>
                  <div className={`relative w-1/2 h-[14rem] sm:w-full sm:h-[16rem] md:h-[20rem] overflow-hidden ${index % 2 === 0 ? 'rounded-l-2xl' : 'rounded-r-2xl'} sm:rounded-none sm:rounded-t-2xl`}>
                    <Image
                      src={buildImageUrl(member.image)}
                      alt={`Photo of ${member.name}`}
                      data-ai-hint="professional headshot"
                      fill
                      className="w-full h-full sm:group-hover:scale-95 transition-transform duration-700 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="w-1/2 sm:w-full p-4 sm:p-4 md:p-6 sm:group-hover:bg-primary/5 transition-colors duration-300 flex flex-col justify-center text-center bg-gradient-to-r from-white/95 to-gray-50/95 backdrop-blur-sm border-l border-primary/10 sm:border-l-0 sm:bg-transparent">
                    <div className="mb-3">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-primary leading-tight sm:group-hover:text-primary/80 transition-colors duration-300 mb-1">
                        {member.name}
                      </h3>
                      {member.role && (
                        <p className="text-primary/80 font-medium text-xs sm:text-sm bg-primary/10 px-2 py-1 rounded-full sm:group-hover:text-muted-foreground/80 transition-colors duration-300 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {member.role}
                        </p>
                      )}
                    </div>
                    <p className="text-foreground/80 text-sm sm:text-base leading-relaxed mb-3 line-clamp-3 sm:line-clamp-2">
                      {member.short_description}
                    </p>
                    {member.primaryButton?.enabled && (
                      <div className="flex justify-center sm:justify-center">
                        <ActionButton
                          button={{
                            ...member.primaryButton,
                            url: member.primaryButton.chooseModuleToOpen === "services" ? `/team/${member.slug}` : undefined
                          }}
                          variant="outline"
                          size="sm"
                          className="text-xs sm:text-sm border-primary/30 hover:bg-primary/10 shadow-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const V3TeamSection = ({
  members,
  heading,
}: {
  members: TeamMember[];
  heading: TeamHeader;
}) => {
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Our Team
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight text-foreground font-headline leading-tight">
            {heading.title}
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-muted-foreground">
            {heading.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-8 sm:gap-y-12 md:gap-y-16 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          {members.map((member) => (
            <div
              key={member.id}
              className="text-center flex flex-col items-center"
            >
              <Image
                src={buildImageUrl(member.image)}
                alt={`Photo of ${member.name}`}
                data-ai-hint="medical professional"
                width={140}
                height={140}
                className="sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-44 lg:h-44 xl:w-52 xl:h-52 rounded-full shadow-2xl object-cover"
              />
              <h3 className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-foreground leading-tight">
                {member.name}
              </h3>
              {member.role && (
                <p className="text-xs sm:text-sm md:text-base leading-6 sm:leading-7 text-muted-foreground mt-1 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {member.role}
                </p>
              )}
              <p className="text-sm sm:text-base text-foreground/80 mt-2 max-w-xs line-clamp-3 sm:line-clamp-2">
                {member.short_description}
              </p>
              {member.primaryButton?.enabled && (
                <div className="mt-3">
                  <ActionButton
                    button={{
                      ...member.primaryButton,
                      url: member.primaryButton.chooseModuleToOpen === "services" ? `/team/${member.slug}` : undefined
                    }}
                    variant="outline"
                    size="sm"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const V4TeamSection = ({
  members,
  heading,
}: {
  members: TeamMember[];
  heading: TeamHeader;
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/5 to-primary/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-primary mb-2">
            Expert Medical Team
          </p>
          <h2 className="text-3xl md:text-5xl font-normal font-headline text-foreground mb-4">
            {heading.title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {members.map((member, index) => (
            <Card
              key={member.id}
              className="group relative overflow-hidden border-0 shadow-2xl sm:hover:shadow-3xl transition-all duration-700 bg-gradient-to-br from-emerald-50/90 to-teal-50/60 backdrop-blur-xl rounded-2xl sm:hover:-rotate-1 sm:hover:scale-105"
            >
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-2xl opacity-50 sm:group-hover:opacity-70 transition-all duration-700" />
              <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-xl z-10">
                Dr. #{String(index + 1).padStart(2, "0")}
              </div>
              <CardContent className="p-4 relative z-10">
                <div className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} sm:block h-full`}>
                  <div className={`relative w-1/2 h-[12rem] sm:w-full sm:h-[16rem] md:h-[20rem] overflow-hidden ${index % 2 === 0 ? 'rounded-l-2xl' : 'rounded-r-2xl'} sm:rounded-none sm:rounded-t-2xl`}>
                    <Image
                      src={buildImageUrl(member.image)}
                      alt={`Photo of ${member.name}`}
                      data-ai-hint="medical professional"
                      fill
                      className="object-cover sm:group-hover:scale-110 sm:group-hover:rotate-2 transition-all duration-1000 rounded-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-4 bg-emerald-100/95 backdrop-blur-md p-1 sm:p-1.5 md:p-2 rounded-full shadow-xl sm:group-hover:scale-110 transition-transform duration-500">
                      <Award className="h-2 w-2 sm:h-3 sm:w-3 md:h-4 md:w-4 text-emerald-600" />
                    </div>
                  </div>
                  <div className="w-1/2 sm:w-full p-3 sm:p-3 md:p-6 flex flex-col justify-center">
                    <div className="bg-gradient-to-br from-emerald-600/90 to-teal-600/90 sm:bg-black/30 backdrop-blur-md rounded-xl sm:rounded-xl md:rounded-2xl p-3 sm:p-3 md:p-4 sm:group-hover:bg-black/40 transition-all duration-500 text-white text-center shadow-xl border border-white/20">
                      <div className="mb-2">
                        <h3 className="text-sm sm:text-sm md:text-lg lg:text-xl font-semibold mb-1 sm:mb-2 sm:group-hover:scale-105 transition-transform duration-300">
                          {member.name}
                        </h3>
                        {member.role && (
                          <p className="text-xs opacity-95 font-medium bg-white/20 px-2 sm:px-2 md:px-3 py-1 sm:py-1 rounded-full mb-2 sm:mb-2 backdrop-blur-sm overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                            {member.role}
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-white/90 leading-relaxed mb-3 sm:mb-3 line-clamp-3 sm:line-clamp-2">
                        {member.short_description}
                      </p>
                      {member.primaryButton?.enabled && (
                        <div className="flex justify-center">
                          <ActionButton
                            button={{
                              ...member.primaryButton,
                              url: member.primaryButton.chooseModuleToOpen === "services" ? `/team/${member.slug}` : undefined
                            }}
                            variant="secondary"
                            size="sm"
                            className="bg-white/90 text-emerald-700 hover:bg-white sm:hover:bg-emerald-200 sm:hover:scale-105 transition-all duration-300 rounded-full font-semibold shadow-lg text-xs px-3 py-1.5"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-md border border-primary/20 rounded-2xl p-6 shadow-xl">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {members.length}+
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Expert Specialists
              </div>
            </div>
            <div className="w-px h-8 bg-primary/20" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground font-medium">
                Available Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export function TeamSection({ members }: { members: TeamMember[] }) {
  const { variant } = useVariant();
  const [mounted, setMounted] = React.useState(false);
  const [heading, setHeading] = useState<TeamHeader | null>(null);
  const safeMembers = Array.isArray(members) ? members : [];

  React.useEffect(() => {
    setMounted(true);
    async function fetchHeading() {
      const headingData = await getTeamHeader();
      setHeading(headingData.data);
    }
    fetchHeading();
  }, []);

  if (!mounted || safeMembers.length === 0 || !heading || heading.isEnable === false) {
    return null;
  }

  switch (variant) {
    case "v2":
      return <V2TeamSection members={safeMembers} heading={heading} />;
    case "v3":
      return <V3TeamSection members={safeMembers} heading={heading} />;
    case "v4":
      return <V4TeamSection members={safeMembers} heading={heading} />;
    default:
      return <V1TeamSection members={safeMembers} heading={heading} />;
  }
}
