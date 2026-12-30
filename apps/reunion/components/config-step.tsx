"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Camera, Mic, MonitorSmartphone } from "lucide-react";

type Props = {
  stream?: MediaStream | null;
  selectedMic: string;
  selectedCamera: string;
  onSelectMic: (id: string) => void;
  onSelectCamera: (id: string) => void;
  onContinue: () => void;
};

export function ConfigStep({
  stream,
  selectedMic,
  selectedCamera,
  onSelectMic,
  onSelectCamera,
  onContinue,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const localStream = useRef<MediaStream | null>(null);
  const [mics, setMics] = useState<MediaDeviceInfo[]>([]);
  const [cams, setCams] = useState<MediaDeviceInfo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const hasDevices = mics.length > 0 || cams.length > 0;
  const streamReady = !loading && !error && Boolean(stream || localStream.current);
  const emptyEnumeration = initialized && streamReady && !hasDevices;
  const activationNeeded = !stream && !localStream.current && !hasDevices && !loading && !error;

  const startDevices = async (mediaStream?: MediaStream | null) => {
    setError(null);
    setLoading(true);
    setInitialized(true);
    try {
      const next = mediaStream ?? (await navigator.mediaDevices.getUserMedia({ video: true, audio: true }));
      localStream.current = next;
      if (videoRef.current) videoRef.current.srcObject = next;
      let all: MediaDeviceInfo[] = [];
      try {
        all = await navigator.mediaDevices.enumerateDevices();
      } catch {
        all = [];
      }
      const micList = all.filter((device) => device.kind === "audioinput");
      const camList = all.filter((device) => device.kind === "videoinput");
      setMics(micList);
      setCams(camList);
      if (!selectedMic && micList[0]) onSelectMic(micList[0].deviceId);
      if (!selectedCamera && camList[0]) onSelectCamera(camList[0].deviceId);
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      if (name === "NotAllowedError") {
        setError("Autorisation refusée. Veuillez autoriser l'accès à la caméra et au micro dans les paramètres de votre navigateur.");
      } else if (name === "NotFoundError") {
        setError("Aucun micro ou caméra détecté.");
      } else if (name === "NotReadableError") {
        setError("Périphérique déjà utilisé par une autre application.");
      } else {
        setError("Impossible d'accéder à la caméra et au micro.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (stream) startDevices(stream);
    // The preview stream is owned by the parent flow.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-1 text-center sm:gap-6 sm:px-2">
      <h2 className="max-w-lg hyphens-auto break-words text-lg font-light tracking-tight text-slate-700 dark:text-white/90 sm:text-xl md:text-3xl">
        Avant de rejoindre votre conseiller nous allons vérifier que votre micro et caméra fonctionne.
      </h2>

      {activationNeeded && (
        <button
          type="button"
          onClick={() => startDevices()}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700"
        >
          Activer mon micro et ma caméra
        </button>
      )}

      {loading && (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
          <p className="text-xs text-slate-400 dark:text-white/50">Accès aux périphériques…</p>
        </div>
      )}

      {error && !loading && (
        <div className="w-full max-w-sm space-y-2">
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-left">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <p className="text-xs text-amber-700 dark:text-amber-200">{error}</p>
          </div>
          <button type="button" onClick={() => startDevices()} className="text-xs text-blue-500 underline">
            Réessayer
          </button>
        </div>
      )}

      {(hasDevices || emptyEnumeration) && (
        <>
          <div className="flex w-full flex-col items-center justify-between gap-6 sm:flex-row sm:gap-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-200 dark:border-white/10 dark:bg-black/30 sm:w-1/2">
              <video ref={videoRef} autoPlay muted playsInline className="mirror absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-1/2">
              {mics.length > 0 && (
                <div className="w-full">
                  <label className="mb-1.5 block font-mono text-[10px] tracking-wider text-slate-500 dark:text-white/40">
                    SÉLECTIONNER LE MICROPHONE
                  </label>
                  <div className="flex items-center gap-2">
                    <Mic className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <select
                      value={selectedMic}
                      onChange={(event) => onSelectMic(event.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs text-slate-700 focus:border-slate-500 focus:outline-none dark:border-white/20 dark:bg-white/10 dark:text-white/80"
                    >
                      {mics.map((device) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label || `Microphone ${device.deviceId.slice(0, 6)}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              {cams.length > 0 && (
                <div className="w-full">
                  <label className="mb-1.5 block font-mono text-[10px] tracking-wider text-slate-500 dark:text-white/40">
                    SÉLECTIONNER LA CAMÉRA
                  </label>
                  <div className="flex items-center gap-2">
                    <Camera className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <select
                      value={selectedCamera}
                      onChange={(event) => onSelectCamera(event.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs text-slate-700 focus:border-slate-500 focus:outline-none dark:border-white/20 dark:bg-white/10 dark:text-white/80"
                    >
                      {cams.map((device) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label || `Caméra ${device.deviceId.slice(0, 6)}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              {mics.length === 0 && cams.length === 0 && (
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-left dark:border-white/10 dark:bg-white/5">
                  <MonitorSmartphone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <p className="text-xs text-slate-500 dark:text-white/50">
                    {emptyEnumeration
                      ? "Périphériques actifs mais noms indisponibles sur cet appareil"
                      : "Aucun périphérique détecté"}
                  </p>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onContinue}
            className="mt-2 rounded-full bg-blue-600 px-10 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700"
          >
            Continuer
          </button>
        </>
      )}
    </div>
  );
}
