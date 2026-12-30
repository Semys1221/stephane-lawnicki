"use client";

import { useMemo, useState } from "react";
import { HouseVisual } from "@/components/house-visual";
import { TOTAL_TICKS, WEEK_PROGRESS, WEEKS, type WeekId } from "@/lib/weeks";

function tickBackground(percentage: number, index: number) {
  const filled = (percentage / 100) * TOTAL_TICKS;
  const part = Math.max(0, Math.min(1, filled - index));
  if (part >= 1) return "#C45345";
  if (part > 0) {
    const p = Math.max(part * 100, 50);
    return `linear-gradient(90deg, #C45345 ${p}%, #EBEBEB ${p}%)`;
  }
  return "#EBEBEB";
}

export default function StrategiePage() {
  const [week, setWeek] = useState<WeekId>(2);
  const ticks = useMemo(
    () => Array.from({ length: TOTAL_TICKS }, (_, index) => tickBackground(WEEK_PROGRESS[week], index)),
    [week],
  );

  return (
    <>
      <main className="main-card" role="main">
        <aside className="visual-column" aria-label="Visuel immobilier minimaliste">
          <HouseVisual />
        </aside>

        <section className="content-column">
          <div>
            <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setWeek(1)}
                title="Retour à la semaine 1"
                aria-label="Retour"
                className="pill-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F2] text-[#111111] hover:bg-[#E7E7E7]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5" />
                  <path d="M12 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <span className="rounded-full bg-[#F2F2F2] px-4 py-2 text-[13px] font-medium text-[#111111]">
                  Semaine {week} / 6
                </span>
                <span className="rounded-full bg-[#111111] px-4 py-2 text-[13px] font-medium text-white">Cap 530k €</span>
              </div>
            </header>

            <div className="mb-5">
              <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                <h1 className="m-0 text-[21px] font-medium tracking-[-0.015em] text-[#111111]">Stratégie d&apos;investissement</h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F2F2] px-2.5 py-1 text-[12px] font-normal text-[#666666]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  30 – 45 jours
                </span>
              </div>
              <div className="text-[42px] font-normal leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[46px]">530 000 €</div>
            </div>

            <div className="mb-6">
              <div className="mb-1 flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2 font-medium text-[#111111]">
                  <span className="inline-block h-[1.5px] w-3 bg-[#9A9A9A]" />
                  <span>Apport min. 50 000 €</span>
                </div>
                <span className="font-normal text-[#9A9A9A]">Objectif 530 000 €</span>
              </div>
              <div className="ticks-container" aria-label={`Avancement Semaine ${week} sur 6`}>
                {ticks.map((background, index) => (
                  <span
                    key={index}
                    className="tick-bar"
                    style={{ background, transitionDelay: `${index * 8}ms` }}
                  />
                ))}
              </div>
            </div>

            <div className="my-6 h-px w-full bg-[#EFEFEF]" />

            <div className="no-print mb-4 flex items-center gap-2" role="tablist" aria-label="Choix de la semaine">
              {([1, 2] as WeekId[]).map((id) => {
                const on = week === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setWeek(id)}
                    className="pill-btn rounded-full px-3 py-1 text-[12px] font-medium"
                    style={{ backgroundColor: on ? "#111111" : "#F2F2F2", color: on ? "#FFFFFF" : "#666666" }}
                  >
                    Semaine {id}
                  </button>
                );
              })}
            </div>

            <p className="summary-paragraph" dangerouslySetInnerHTML={{ __html: WEEKS[week].html }} />
          </div>
        </section>
      </main>

      <div className="no-print mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => window.print()}
          className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[#D6D6D6]/70 px-3.5 py-1.5 text-[12px] font-medium text-[#4A4A4A] hover:bg-[#CCCCCC]"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Exporter / Imprimer PDF
        </button>
      </div>
    </>
  );
}
