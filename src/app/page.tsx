"use client";

import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyUs } from "@/components/sections/WhyUs";
import { Programs } from "@/components/sections/Programs";
import { News } from "@/components/sections/News";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";
import { SortableSections } from "@/components/editor/SortableSections";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Stats />
      <SortableSections
        sections={[
          { id: "why-us", label: "Nima uchun biz", render: () => <WhyUs /> },
          { id: "programs", label: "Yo'nalishlar", render: () => <Programs compact /> },
          { id: "news", label: "Yangiliklar", render: () => <News /> },
          { id: "testimonials", label: "Sharhlar", render: () => <Testimonials /> },
          { id: "cta", label: "CTA", render: () => <CTA /> },
        ]}
      />
    </div>
  );
}
