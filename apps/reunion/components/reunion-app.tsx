"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { ConfigStep } from "./config-step";
import { IntroStep } from "./intro-step";
import { MeetingRoom } from "./meeting-room";
import { WelcomeStep } from "./welcome-step";

type Step = "welcome" | "config" | "intro" | "meeting";

const STEP_LABELS: Record<Step, string> = {
  welcome: "BIENVENUE",
  config: "CONFIGURATION",
  intro: "CONFIGURATION",
  meeting: "DIRECT",
};

const ORDER: Step[] = ["welcome", "config", "intro", "meeting"];

export function ReunionApp() {
  const [step, setStep] = useState<Step>("welcome");
  const [date, setDate] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [selectedMic, setSelectedMic] = useState("");
  const [selectedCamera, setSelectedCamera] = useState("");
  const streamRef = useRef<MediaStream | null>(null);
  const lastRemoteUpdate = useRef(0);
  const ignoreRemoteUntil = useRef(0);

  const applyTheme = useCallback((dark: boolean) => {
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const publishTheme = useCallback(
    async (dark: boolean) => {
      applyTheme(dark);
      ignoreRemoteUntil.current = Date.now() + 1500;
      try {
        const response = await fetch("/api/theme", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isDark: dark }),
        });
        const data = (await response.json()) as { updatedAt?: number };
        if (data.updatedAt) lastRemoteUpdate.current = data.updatedAt;
      } catch {
        // Local theme still applies if the sync route is unavailable.
      }
    },
    [applyTheme],
  );

  useEffect(() => {
    const tick = () => {
      setDate(new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }).toUpperCase());
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      if (Date.now() < ignoreRemoteUntil.current) return;
      try {
        const response = await fetch("/api/theme", { cache: "no-store" });
        const data = (await response.json()) as { isDark: boolean; updatedAt: number };
        if (cancelled || data.updatedAt <= lastRemoteUpdate.current) return;
        lastRemoteUpdate.current = data.updatedAt;
        applyTheme(data.isDark);
      } catch {
        // Ignore transient polling errors.
      }
    };
    poll();
    const id = window.setInterval(poll, 1500);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [applyTheme]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  const advance = useCallback(async () => {
    if (step === "welcome") {
      try {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      } catch {
        console.warn("Permission caméra/micro refusée ou indisponible");
      }
    }
    const index = ORDER.indexOf(step);
    if (index < ORDER.length - 1) setStep(ORDER[index + 1]);
  }, [step]);

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <div
        className="absolute inset-0 dark:hidden"
        style={{ background: "radial-gradient(ellipse at 50% 50%, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)" }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{ background: "radial-gradient(ellipse at 50% 50%, #64748b 0%, #1e293b 50%, #0f172a 100%)" }}
      />

      <div className="fixed left-8 top-8 z-40 hidden items-center gap-2.5 md:flex">
        <a href="https://sylkconseils.com" className="group flex items-center gap-2.5">
          <Image
            src="/logo-circle.webp"
            alt="SYLK Conseils"
            width={28}
            height={28}
            className="rounded-full ring-1 ring-slate-400/30 transition-all group-hover:ring-slate-400/60 dark:ring-white/20 dark:group-hover:ring-white/40"
            priority
          />
          <span className="font-serif text-sm font-normal tracking-widest text-slate-400 transition-colors group-hover:text-slate-600 dark:text-white/80 dark:group-hover:text-white">
            SYLK Conseils
          </span>
        </a>
      </div>

      <div className="fixed left-8 top-28 z-40 hidden flex-col gap-5 md:flex">
        {[
          ["Accueil", "https://sylkconseils.com"],
          ["Services", "https://sylkconseils.com/expertises"],
          ["Conseil", "https://sylkconseils.com/le-cabinet"],
          ["Contact", "https://sylkconseils.com/consultation"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-slate-600 dark:text-white/50 dark:hover:text-white/80"
          >
            {label}
          </a>
        ))}
      </div>

      <div className="fixed bottom-8 left-8 z-40 hidden max-w-[200px] md:block">
        <p className="text-[10px] uppercase leading-relaxed tracking-wider text-slate-400 dark:text-white/30">
          Optimisation fiscale, préparation de la retraite & transmission dans les meilleures conditions
        </p>
      </div>

      <div className="fixed right-8 top-8 z-40 hidden flex-col items-end gap-2 md:flex">
        {date && <span className="font-mono text-[10px] tracking-widest text-slate-400 dark:text-white/40">{date}</span>}
        <div className="mt-1 flex items-center gap-2">
          <button
            type="button"
            onClick={() => publishTheme(!isDark)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-400 transition-all hover:border-slate-400 hover:text-slate-600 dark:border-white/20 dark:text-white/50 dark:hover:border-white/40 dark:hover:text-white/80"
            aria-label="Basculer le thème"
          >
            <Moon size={12} />
          </button>
          <button
            type="button"
            onClick={() => publishTheme(!isDark)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-400 transition-all hover:border-slate-400 hover:text-slate-600 dark:border-white/20 dark:text-white/50 dark:hover:border-white/40 dark:hover:text-white/80"
            aria-label="Basculer le thème"
          >
            <Sun size={12} />
          </button>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-40 hidden flex-col items-end gap-0.5 md:flex">
        <span className="text-[10px] tracking-wider text-slate-400 dark:text-white/30">© 2026 SYLK CONSEILS</span>
        <a
          href="https://www.linkedin.com/in/stephane-lawnicki"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-wider text-slate-400 dark:text-white/30"
        >
          LINKEDIN
        </a>
      </div>

      <div className="absolute inset-0 z-30 flex items-center justify-center p-4">
        <div className="relative z-30 flex min-h-[70dvh] w-[92vw] max-w-3xl flex-col sm:w-[80vw] md:w-[60vw]">
          <div className="flex min-h-[70dvh] w-full flex-1 flex-col rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-2xl backdrop-blur-[15px] dark:border-white/15 dark:bg-white/10 sm:p-6 md:p-8">
            <div className="absolute right-5 top-4 font-mono text-[10px] tracking-widest text-slate-400 dark:text-white/30">
              {STEP_LABELS[step]}
            </div>
            {step !== "meeting" ? (
              <div key={step} className="animate-slide-in flex flex-1">
                {step === "welcome" && <WelcomeStep onContinue={advance} />}
                {step === "config" && (
                  <ConfigStep
                    stream={streamRef.current}
                    selectedMic={selectedMic}
                    selectedCamera={selectedCamera}
                    onSelectMic={setSelectedMic}
                    onSelectCamera={setSelectedCamera}
                    onContinue={advance}
                  />
                )}
                {step === "intro" && <IntroStep onContinue={advance} />}
              </div>
            ) : (
              <MeetingRoom isDark={isDark} selectedMic={selectedMic} selectedCamera={selectedCamera} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
