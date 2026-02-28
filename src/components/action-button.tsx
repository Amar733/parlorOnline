"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Phone, Mail, ArrowRight } from "lucide-react";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { useTopbar } from "@/hooks/use-topbar";

interface ActionButtonProps {
  button?: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
    url?: string;
  };
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
  className?: string;
}

const getButtonIcon = (moduleType: string, buttonText: string) => {
  // First check module type
  if (moduleType === "appointment" || moduleType === "demo") {
    return <Calendar className="mr-2 h-4 w-4" />;
  }
  if (moduleType === "call") {
    return <Phone className="mr-2 h-4 w-4" />;
  }
  if (moduleType === "email") {
    return <Mail className="mr-2 h-4 w-4" />;
  }

  // Fallback to button text analysis
  if (!buttonText) return <ArrowRight className="mr-2 h-4 w-4" />;
  const text = buttonText.toLowerCase();
  if (text.includes("appointment") || text.includes("book") || text.includes("schedule") || text.includes("meeting")) {
    return <Calendar className="mr-2 h-4 w-4" />;
  }
  if (text.includes("call") || text.includes("phone")) {
    return <Phone className="mr-2 h-4 w-4" />;
  }
  if (text.includes("email") || text.includes("mail")) {
    return <Mail className="mr-2 h-4 w-4" />;
  }
  return <ArrowRight className="mr-2 h-4 w-4" />;
};

export function ActionButton({ button, variant = "default", size = "lg", className }: ActionButtonProps) {
  const { openModal } = useBookAppointment();
  const topbarData = useTopbar();

  if (!button || !button.enabled || !button.buttonText) return null;

  const handleClick = () => {
    const module = button.chooseModuleToOpen;
    if (module === "appointment" || module === "demo") {
      openModal();
    } else if (module === "call") {
      if (topbarData?.phone) window.location.href = `tel:${topbarData.phone}`;
    } else if (module === "email") {
      if (topbarData?.email) window.location.href = `mailto:${topbarData.email}`;
    } else if (module === "services" && button.url) {
      window.location.href = button.url;
    } else if (module === "url" && button.url) {
      window.location.href = button.url;
    } else if (module === "contact") {
      window.location.href = "/contact";
    }
  };

  return (
    <Button variant={variant} size={size} onClick={handleClick} className={className}>
      {getButtonIcon(button.chooseModuleToOpen, button.buttonText)}
      {button.buttonText}
    </Button>
  );
}
