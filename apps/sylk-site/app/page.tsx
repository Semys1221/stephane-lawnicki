"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calendar, Linkedin, Star } from "lucide-react";
import { VideoModal } from "@/components/video-modal";
import { SITE, TESTIMONIALS } from "@/lib/site";

export default function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-white">
        <section className="-mt-16 grid min-h-[100svh] grid-cols-1 bg-white pt-16 lg:grid-cols-2">
          <div className="relative h-[50vh] w-full overflow-hidden lg:h-auto">
            <Image
              src="/img/hero-portrait.webp"
              alt="Stéphane Lawnicki"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-4 left-4 z-20 max-w-[min(80%,22rem)] lg:bottom-8 lg:left-8">
              <div className="bg-[#0b1f33]/50 px-4 py-3 backdrop-blur-[2px] lg:px-5 lg:py-3.5">
                <div className="mb-1 font-mono text-small uppercase tracking-[0.2em] text-white/95 [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                  CABINET SYLK Conseils
                </div>
                <p className="text-small leading-relaxed tracking-wide text-white/85 [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                  Stéphane Lawnicki, Fondateur
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex w-full flex-col justify-center overflow-hidden border-t border-marketing-border/60 bg-white px-6 py-16 text-marketing-foreground xs:px-8 sm:px-12 lg:border-l lg:border-t-0 lg:px-16 lg:py-20 lg:pt-24 xl:px-24">
            <div className="relative z-10 mx-auto max-w-lg lg:mx-0 lg:max-w-xl">
              <div className="mb-8 flex w-fit items-center gap-2 border border-marketing-border bg-white px-4 py-2 lg:mb-10 lg:px-5 lg:py-2.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-[#0A66C2] lg:h-5 lg:w-5">
                  <svg className="h-2 w-2 fill-white lg:h-2.5 lg:w-2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </span>
                <span className="text-small font-semibold uppercase tracking-widest text-[#0A66C2]">
                  Suivi par +3 000 personnes sur LinkedIn
                </span>
              </div>

              <h1 className="heading-1 mb-6 font-extralight leading-[1.15] tracking-tight text-marketing-foreground lg:mb-8">
                Stratégie patrimoniale
                <br />
                <span className="font-serif italic font-normal text-marketing-link">et optimisation fiscale</span>
              </h1>
              <p className="mb-10 text-xl leading-[1.7] text-marketing-muted lg:mb-12">
                Une expertise dédiée aux dirigeants, cadres supérieurs et familles souhaitant structurer, sécuriser et
                transmettre leur patrimoine dans un cadre juridique et fiscal maîtrisé.
              </p>
              <div className="flex flex-col items-stretch gap-4 xs:flex-row xs:items-center">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="flex w-full items-center justify-center gap-3 bg-marketing-foreground px-6 py-3.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(11,31,51,0.12)] transition-colors hover:bg-[#0a1829] active:scale-[0.98] xs:w-auto"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-white/15 p-1.5 text-white">
                    <Calendar size={12} />
                  </span>
                  Voir la vidéo
                </button>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-3 border border-marketing-border bg-white px-6 py-3.5 text-sm font-medium text-marketing-foreground transition-colors hover:bg-marketing-surface-subtle xs:w-auto"
                >
                  <Linkedin size={16} className="shrink-0 text-[#0A66C2]" />
                  Découvrir le dirigeant
                  <ArrowRight size={14} className="shrink-0 opacity-80" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="relative flex flex-col items-center overflow-hidden bg-gradient-to-b from-white to-[#F8F9FA] px-6 py-24 text-center lg:py-32">
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
            <div className="mb-6 flex items-center gap-2 text-small font-semibold uppercase tracking-widest text-slate-400 xs:mb-8">
              <span className="text-lead leading-none">◇</span> LE CABINET
            </div>
            <h2 className="heading-2 mb-16 font-light leading-[1.1] tracking-tight text-[#1A1A1A]">Une expertise éprouvée</h2>
            <div className="grid w-full grid-cols-1 items-center gap-12 text-left lg:grid-cols-5 lg:gap-20">
              <div className="space-y-6 lg:col-span-2">
                <p className="text-lead block leading-relaxed text-slate-600">
                  Fondé en 2019, SYLK Conseils accompagne une clientèle de dirigeants, cadres supérieurs et familles dans
                  la gestion et l&apos;optimisation de leur patrimoine.
                </p>
                <div className="h-px w-12 bg-slate-200" />
                <p className="text-small block leading-relaxed text-slate-500">
                  Le cabinet s&apos;appuie sur une équipe de professionnels expérimentés et une méthodologie rigoureuse
                  pour offrir un conseil indépendant et personnalisé.
                </p>
                <Link
                  href="/le-cabinet"
                  className="group mt-4 inline-flex items-center gap-3 bg-[#111111] py-2 pl-6 pr-2 text-sm font-medium text-white transition-all hover:bg-black"
                >
                  En savoir plus
                  <span className="bg-white p-1.5 text-black transition-transform group-hover:translate-x-1">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-3 lg:gap-6">
                {[
                  ["10+", "Années d'expertise"],
                  ["350", "Clients accompagnés"],
                  ["5+", "Classes d'actifs"],
                  ["5.0", "Note moyenne"],
                ].map(([value, label]) => (
                  <div key={label} className="border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md lg:p-8">
                    <div className="heading-2 mb-3 font-light text-[#1A1A1A]">{value}</div>
                    <div className="text-small font-light text-slate-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mb-20 max-w-[1600px] px-4 lg:mb-32 lg:px-8">
          <div className="relative h-[500px] overflow-hidden bg-[#1a202c] lg:h-[700px]">
            <Image
              src="/img/lyon-saone.jpg"
              alt=""
              fill
              className="object-cover object-[center_60%] opacity-90"
              sizes="(max-width: 768px) 100vw, 80vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B14]/90 via-[#050B14]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/60 via-[#050B14]/20 to-transparent lg:via-transparent" />
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 pb-8 xs:p-8 xs:pb-12 lg:flex-row lg:items-end lg:justify-between lg:p-16 lg:pb-16">
              <h3 className="heading-1 mb-6 max-w-xl font-light leading-[1.05] tracking-tight text-white lg:mb-0">
                Une stratégie
                <br />
                bâtie pour durer
              </h3>
              <div className="border border-white/5 bg-black/20 p-6 backdrop-blur-md lg:ml-12 lg:max-w-sm lg:border-none lg:bg-transparent lg:p-0">
                <p className="text-lead mb-6 leading-relaxed text-white/80 lg:mb-8">
                  L&apos;optimisation fiscale et la structuration patrimoniale sont des disciplines de précision. Notre
                  cabinet vous accompagne dans la mise en œuvre de solutions adaptées à votre situation.
                </p>
                <Link
                  href="/expertises/fiscalite"
                  className="group flex w-fit items-center gap-3 bg-white py-2 pl-6 pr-2 text-sm font-medium text-black transition-all hover:bg-gray-100"
                >
                  Découvrir nos expertises
                  <span className="bg-black p-1.5 text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8F9FA] py-12 md:py-24 lg:py-32">
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 md:space-y-16">
            <div className="relative z-10 mx-auto max-w-2xl space-y-4 text-center md:space-y-6">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 md:text-xs">Témoignages</div>
              <h2 className="px-2 text-3xl font-light leading-tight tracking-tight text-[#1A1A1A] xs:text-4xl lg:text-5xl">
                Ils nous font confiance
              </h2>
              <p className="mx-auto max-w-xl px-2 text-sm font-light leading-relaxed text-slate-500 md:text-base">
                Ce que nos clients disent de notre accompagnement.
              </p>
            </div>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <article key={item.author} className="flex flex-col border border-gray-100 bg-white shadow-sm">
                  <div className="p-5 pb-0 md:p-6">
                    <div className="mb-4 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 pt-2 md:p-6">
                    <blockquote>
                      <p className="text-sm font-light leading-relaxed text-[#1A1A1A] md:text-base">“{item.quote}”</p>
                    </blockquote>
                    <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-slate-100 text-slate-600 md:h-12 md:w-12">
                        {item.initial}
                      </div>
                      <div>
                        <cite className="block text-xs font-medium not-italic text-slate-900 md:text-sm">{item.author}</cite>
                        <span className="block text-[10px] text-slate-500 md:text-xs">{item.title}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mx-auto flex max-w-md flex-col items-center justify-center space-y-2 border-t border-slate-200/60 pt-8">
              <p className="px-4 text-center text-[10px] font-light uppercase tracking-wider text-slate-400 md:text-xs">
                4.9/5 avis clients
              </p>
            </div>
          </div>
        </section>
      </div>
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
