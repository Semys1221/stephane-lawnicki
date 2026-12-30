"use client";

import Image from "next/image";

export function WelcomeStep({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <div className="mb-2 flex items-center gap-3">
        <div className="relative shrink-0">
          <div className="absolute -inset-2 rounded-full bg-blue-500/20 blur-md" />
          <Image
            src="/logo-circle.webp"
            alt="SYLK Conseils"
            width={40}
            height={40}
            className="relative rounded-full ring-2 ring-blue-400/40"
            priority
          />
        </div>
        <span className="text-lg font-medium tracking-wide text-slate-700 dark:text-white/80">SYLK Conseils</span>
      </div>
      <h1 className="max-w-lg hyphens-auto break-words text-xl font-light tracking-tight text-slate-700 dark:text-white/90 sm:text-2xl md:text-5xl">
        Ravi de vous retrouver pour faire le point sur votre situation et vos objectifs.
      </h1>
      <button
        type="button"
        onClick={onContinue}
        className="mt-4 rounded-full bg-blue-600 px-10 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-700 active:bg-blue-800"
      >
        Continuer
      </button>
    </div>
  );
}
