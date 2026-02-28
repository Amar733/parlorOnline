"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ActionButton } from "@/components/action-button";
import { BookAppointmentModal } from "@/components/book-appointment-modal";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Phone, Award, Star } from "lucide-react";
import { buildImageUrl } from "@/utils/buildImageUrl";
import { useState } from "react";
import type { TeamMember } from "@/lib/types";
import { sanitizeHtml } from "@/lib/sanitize";

interface TeamMemberClientProps {
  member: TeamMember;
  phoneNumber: string;
}

export default function TeamMemberClient({ member, phoneNumber }: TeamMemberClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
                <Image
                  src={buildImageUrl(member.image)}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              
              <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Medical Professional</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{member.name}</h1>
                <p className="text-lg sm:text-xl text-primary font-semibold mb-4">{member.role}</p>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">{member.short_description}</p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  {member.secondaryButton?.enabled && (
                    <ActionButton
                      button={member.secondaryButton}
                      variant="default"
                      size="sm"
                      className="flex items-center justify-center gap-2 text-sm sm:text-base"
                    />
                  )}
                  {member.tertiaryButton?.enabled && (
                    <ActionButton
                      button={member.tertiaryButton}
                      variant="outline"
                      size="sm"
                      className="flex items-center justify-center gap-2 text-sm sm:text-base"
                    />
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">About {member.name}</h2>
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(member.description) }}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {member.keywords.length > 0 && (
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary" />
                    Specializations
                  </h3>
                  <div className="space-y-2">
                    {member.keywords.map((keyword, index) => (
                      <div
                        key={index}
                        className="bg-secondary/50 text-secondary-foreground px-3 py-2 rounded-lg text-sm font-medium"
                      >
                        {keyword}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-4 sm:p-6 text-center">
                <Calendar className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-4 opacity-80" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Ready to Schedule?</h3>
                <p className="text-xs sm:text-sm opacity-90 mb-4">
                  Book your consultation with {member.name} today
                </p>
                {member.tertiaryButton?.enabled && (
                  <ActionButton
                    button={member.tertiaryButton}
                    variant="secondary"
                    size="default"
                    className="w-full"
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BookAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}