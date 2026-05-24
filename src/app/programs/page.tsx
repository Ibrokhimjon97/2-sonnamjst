"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Programs } from "@/components/sections/Programs";

export default function ProgramsPage() {
  return (
    <div>
      <PageHeader
        badge="Yo'nalishlar"
        title="Tibbiyot ta'limining keng qamrovli yo'nalishlari"
        subtitle="6 ta zamonaviy yo'nalish bo'yicha 3 yillik kunduzgi shaklda ta'lim"
        breadcrumbs={[{ label: "Yo'nalishlar" }]}
      />
      <Programs />
    </div>
  );
}
