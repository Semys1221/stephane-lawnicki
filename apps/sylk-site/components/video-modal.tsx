"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

export function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (!open) {
      setBooking(false);
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const play = videoRef.current?.play();
    play?.catch(() => undefined);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/55 p-4 backdrop-blur-[14px]"
      role="dialog"
      aria-modal="true"
      aria-label="Vidéo de présentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-[min(78vh,750px)] w-[min(90vw,896px)] flex-col items-center gap-4 border border-white/70 bg-white/65 p-6 shadow-[0_8px_40px_rgba(11,31,51,0.12)]">
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-3.5 top-2.5 text-[26px] leading-none text-marketing-foreground"
        >
          ×
        </button>
        {booking ? (
          <>
            <iframe
              title="Réserver un échange"
              src={`${SITE.calendlyVideo}?embed_type=Inline&hide_gdpr_banner=1`}
              className="min-h-0 w-full flex-1 border-0"
            />
            <a
              href={SITE.calendlyVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-marketing-muted"
            >
              Ouvrir le calendrier dans un nouvel onglet
            </a>
          </>
        ) : (
          <>
            <div className="relative aspect-[9/16] max-h-[55vh] min-h-0 flex-1 overflow-hidden border border-white/50 bg-black">
              <video
                ref={videoRef}
                src={SITE.videoUrl}
                poster="/video/poster.jpg"
                className="h-full w-full object-cover"
                autoPlay
                muted
                playsInline
                controls
                preload="auto"
              />
              <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2">
                <Image src="/img/funnel-logo-circle.webp" alt="" width={24} height={24} className="rounded-full" />
                <span className="text-[10px] font-medium tracking-wide text-white/85">SYLK Conseils</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBooking(true)}
              className="text-sm font-medium tracking-wide text-marketing-muted"
            >
              Réserver un échange
            </button>
          </>
        )}
      </div>
    </div>
  );
}
