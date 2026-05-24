"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText, EditableImage } from "@/components/editor/Editable";

export function CTA() {
  const { content } = useContent();
  return (
    <section className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-brand-700 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 -z-0 opacity-30">
            <EditableImage
              path="cta.image"
              alt=""
              imgClassName="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-700/90 to-brand-700/40" />
          </div>
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                <EditableText path="cta.title" />
              </h2>
              <p className="mt-4 max-w-xl text-base text-brand-50/80">
                <EditableText path="cta.description" multiline />
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={content.cta.primary.href} className="btn-accent">
                  <Icon name="GraduationCap" className="h-4 w-4" />
                  <EditableText path="cta.primary.label" />
                </Link>
                <Link
                  href={content.cta.secondary.href}
                  className="btn bg-white/10 text-white ring-1 ring-inset ring-white/20 hover:bg-white/20"
                >
                  <EditableText path="cta.secondary.label" />
                  <Icon name="ArrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="hidden justify-end lg:flex">
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-white/10 blur-2xl" />
                <div className="relative grid h-48 w-48 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
                  <Icon name="HeartPulse" className="h-20 w-20 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
