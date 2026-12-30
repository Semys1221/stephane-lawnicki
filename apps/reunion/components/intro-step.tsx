"use client";

import { Maximize } from "lucide-react";

export function IntroStep({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 dark:bg-blue-500/20">
        <Maximize size={24} className="text-blue-600 dark:text-blue-300" />
      </div>
      <h1 className="max-w-md text-3xl font-light tracking-tight text-slate-700 dark:text-white/90 md:text-4xl">
        Une fois dans la réunion, cliquez sur <span className="font-medium">Plein écran</span> pour activer
      </h1>
      <p className="max-w-xs text-sm text-slate-400 dark:text-white/50">
        Appuyez sur{" "}
        <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs text-slate-500 dark:bg-white/10 dark:text-white/60">
          Echap
        </kbd>{" "}
        pour quitter le mode plein écran
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="mt-4 rounded-full bg-blue-600 px-10 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-700 active:bg-blue-800"
      >
        Rejoindre la réunion
      </button>
    </div>
  );
}
