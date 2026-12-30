import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/site";

export default function ConsultationPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Session Stratégique Privée"
        subtitle="Un temps dédié pour structurer, avec clarté et précision, l'architecture de vos futurs succès financiers."
      />
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-center text-lead leading-relaxed text-neutral-800">
          <p>
            Nous prenons l&apos;investissement de nos partenaires extrêmement au sérieux. Pour qu&apos;une session
            stratégique soit à la mesure de vos attentes et produise la clarté nécessaire, elle ne doit souffrir
            d&apos;aucune précipitation.
          </p>
          <p>
            Nous vous invitons à sélectionner un créneau horaire où vous serez dans de bonnes dispositions, au calme, et
            suffisamment disponible pour parler librement avec du temps devant vous. C&apos;est dans cette sérénité que
            naissent les stratégies les plus décisives.
          </p>
          <div className="pb-16 pt-12">
            <a
              href={SITE.consultationBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="group mx-auto flex w-fit items-center gap-3 bg-[#111111] py-3 pl-8 pr-3 text-sm font-medium text-white transition-all hover:bg-black"
            >
              Réserver ma session privée
              <span className="bg-white p-2 text-black transition-transform group-hover:translate-x-1">
                <ArrowRight size={14} />
              </span>
            </a>
          </div>
          <p className="border-t border-neutral-100 pt-8 text-marketing-muted">
            <span className="font-medium text-black">Les décisions qui façonnent l&apos;avenir se prennent aujourd&apos;hui.</span>
            <br />
            <br />
            Bonne journée !!!
          </p>
        </div>
      </section>
    </div>
  );
}
