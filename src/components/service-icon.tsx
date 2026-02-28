"use client";

import { Stethoscope, HeartPulse, Microscope, Leaf, Dna, Bot, LucideProps } from "lucide-react";
import { useMemo } from "react";

const iconMap = {
  Stethoscope,
  HeartPulse,
  Microscope,
  Leaf,
  Dna,
  Bot,
};

type IconName = keyof typeof iconMap;

interface ServiceIconProps extends LucideProps {
  iconName: string;
}

export function ServiceIcon({ iconName, ...props }: ServiceIconProps) {
  const Icon = useMemo(() => iconMap[iconName as IconName] || Stethoscope, [iconName]);
  return <Icon {...props} />;
}
