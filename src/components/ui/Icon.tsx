"use client";

import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

export type IconName = keyof typeof Icons;

export function Icon({
  name,
  ...props
}: { name: string } & LucideProps) {
  const Cmp = (Icons as unknown as Record<string, React.ComponentType<LucideProps>>)[name];
  if (!Cmp) {
    return <Icons.Circle {...props} />;
  }
  return <Cmp {...props} />;
}

// Pre-loaded common icons for inspector pickers
export const COMMON_ICONS: string[] = [
  "Stethoscope", "HeartPulse", "Microscope", "TestTube", "FlaskConical",
  "Pill", "Syringe", "Hospital", "Activity", "Brain", "Bone", "Eye",
  "Smile", "Baby", "ShieldCheck", "Award", "GraduationCap", "BookOpen",
  "Users", "User", "Building", "Calendar", "Clock", "Phone", "Mail",
  "MapPin", "Globe2", "Trophy", "Star", "Heart", "ClipboardList",
  "FileText", "HeartHandshake", "Sparkles", "Lightbulb", "Target",
  "Briefcase", "CheckCircle2", "ArrowRight", "ArrowUpRight",
];
