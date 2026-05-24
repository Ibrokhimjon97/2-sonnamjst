"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText, EditableImage } from "@/components/editor/Editable";

export function Hero() {
  const { content } = useContent();
  const { hero } = content;

  return (
    <section className="hero-grad relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 dot-grid opacity-40"
      />
      <div className="container grid grid-cols-1 items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6 animate-fade-up">
          <span className="chip">
            <Icon name="Sparkles" className="h-3.5 w-3.5" />
            <EditableText path="hero.badge" />
          </span>
          <h1 className="font-display text-4xl font-bold leading-[1.05] text-brand-900 sm:text-5xl md:text-6xl">
            <EditableText path="hero.title" /> {" "}
            <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-accent-500 bg-clip-text text-transparent">
              <EditableText path="hero.highlightedTitle" />
            </span>
          </h1>
          <p className="max-w-xl text-base text-brand-700/80 sm:text-lg">
            <EditableText path="hero.description" multiline />
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={hero.primaryCta.href} className="btn-primary">
              <EditableText path="hero.primaryCta.label" />
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Link>
            <Link href={hero.secondaryCta.href} className="btn-secondary">
              <EditableText path="hero.secondaryCta.label" />
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-4">
            {hero.features.map((f, i) => (
              <div
                key={f.id}
                className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-800 ring-1 ring-brand-100 backdrop-blur"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <Icon name={f.icon} className="h-3.5 w-3.5" />
                </span>
                <EditableText path={`hero.features[${i}].label`} />
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-accent-100 blur-3xl" />
          <div className="absolute -bottom-10 -right-6 h-40 w-40 rounded-full bg-brand-100 blur-3xl" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white">
            <EditableImage
              path="hero.backgroundImage"
              alt="Tibbiyot texnikumi"
              imgClassName="h-full w-full object-cover"
            />
            {/* Floating cards */}
            <div className="absolute left-4 top-6 hidden rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-brand-100 backdrop-blur md:flex md:items-center md:gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Icon name="Award" className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-brand-700/70">Akkreditatsiya</div>
                <div className="text-sm font-semibold text-brand-900">SSV litsenziyasi</div>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 hidden rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-brand-100 backdrop-blur md:flex md:items-center md:gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-100 text-accent-600">
                <Icon name="Users" className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-accent-700/80">Talabalar</div>
                <div className="text-sm font-semibold text-brand-900">2 400+ faol</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
