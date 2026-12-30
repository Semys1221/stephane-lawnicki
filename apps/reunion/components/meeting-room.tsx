"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import type { DailyCall } from "@daily-co/daily-js";
import { CALENDLY_URL, DAILY_ROOM_URL, DARK_THEME, LIGHT_THEME } from "@/lib/config";

export function MeetingRoom({
  isDark,
  selectedMic,
  selectedCamera,
}: {
  isDark: boolean;
  selectedMic: string;
  selectedCamera: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<DailyCall | null>(null);
  const [callEnded, setCallEnded] = useState(false);
  const [mobileFS, setMobileFS] = useState(false);

  useEffect(() => {
    const handler = () => {
      const isFS = Boolean(document.fullscreenElement);
      if (!isFS) setMobileFS(false);
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const isFS = Boolean(document.fullscreenElement);
    if (isFS || mobileFS) {
      if (isFS) document.exitFullscreen().catch(() => undefined);
      setMobileFS(false);
      return;
    }
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => setMobileFS(true));
    } else {
      setMobileFS(true);
    }
  }, [mobileFS]);

  useEffect(() => {
    if (!containerRef.current || frameRef.current) return;
    let destroyed = false;
    let frame: DailyCall | undefined;

    import("@daily-co/daily-js").then(({ default: DailyIframe }) => {
      if (destroyed || !containerRef.current) return;
      try {
        frame = DailyIframe.createFrame(containerRef.current, {
          showLeaveButton: true,
          iframeStyle: {
            width: "100%",
            height: "100%",
            minHeight: "52dvh",
            border: "none",
            borderRadius: "16px",
          },
        });
        frameRef.current = frame;
        frame.setTheme(isDark ? DARK_THEME : LIGHT_THEME).catch(() => undefined);
        frame.setDailyLang("fr");
        frame.join({
          url: DAILY_ROOM_URL,
          audioSource: selectedMic || true,
          videoSource: selectedCamera || true,
        });
        const iframeEl = frame.iframe();
        if (iframeEl) {
          iframeEl.setAttribute("allow", "camera *; microphone *; autoplay *");
          iframeEl.style.width = "100%";
          iframeEl.style.height = "100%";
          iframeEl.style.minHeight = "52dvh";
        }
        frame.on("left-meeting", () => {
          frameRef.current?.destroy();
          frameRef.current = null;
          setCallEnded(true);
        });
      } catch {
        console.warn("Daily.co non disponible");
      }
    });

    return () => {
      destroyed = true;
      frame?.destroy();
      frameRef.current = null;
    };
    // Join once when the meeting step mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    frameRef.current?.setTheme(isDark ? DARK_THEME : LIGHT_THEME).catch(() => undefined);
  }, [isDark]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-4 flex items-center justify-center gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-600 transition-all hover:bg-blue-500/20 dark:bg-blue-500/20 dark:text-blue-300 dark:hover:bg-blue-500/30"
        >
          <Calendar size={16} />
          Réserver le prochain rendez-vous
        </a>
        {!callEnded && (
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-200/60 px-4 py-1.5 text-xs font-medium text-slate-600 transition-all hover:bg-slate-300/60 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/20"
          >
            Plein écran
          </button>
        )}
      </div>

      {callEnded ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="max-w-md text-center">
            <p className="text-4xl font-light text-slate-700 dark:text-white/90">Bonne journée !!!</p>
            <p className="mt-8 text-xs text-slate-400 dark:text-white/40">Vous pouvez fermer cette page.</p>
          </div>
        </div>
      ) : (
        <div className="h-[52dvh] min-h-[52dvh] flex-1 overflow-hidden rounded-xl bg-slate-200 dark:bg-black/30">
          <div
            ref={containerRef}
            className={`h-full min-h-[52dvh] w-full ${mobileFS ? "fixed inset-0 z-50 h-dvh min-h-dvh bg-slate-900" : ""}`}
          />
        </div>
      )}
    </div>
  );
}
