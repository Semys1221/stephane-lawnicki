import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";

const CARDS = [
  {
    href: "/expertises/fiscalite",
    title: "Stratégie Fiscale",
    description:
      "Optimisation de la fiscalité des revenus, du patrimoine et de la transmission dans le respect du cadre légal.",
  },
  {
    href: "/expertises/patrimoine",
    title: "Gestion de Patrimoine",
    description: "Structuration, sécurisation et diversification des actifs patrimoniaux.",
  },
  {
    href: "/expertises/transmission",
    title: "Transmission",
    description: "Préparez et sécurisez la transmission de vos biens dans les meilleures conditions.",
  },
  {
    href: "/expertises/retraite",
    title: "Retraite",
    description: "Anticipez et construisez une stratégie retraite adaptée à vos objectifs de vie.",
  },
];

export default function ExpertisesPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Nos domaines d'expertise"
        subtitle="Une ingénierie patrimoniale complète au service de vos objectifs."
      />
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {CARDS.map((card) => (
            <Link key={card.href} href={card.href} className="group block h-full">
              <div className="flex h-full flex-col justify-between overflow-hidden border border-neutral-100 bg-neutral-50 p-10 transition-all duration-500 hover:border-black/5 hover:shadow-xl">
                <div>
                  <h3 className="heading-3 mb-4 tracking-tight text-black transition-colors group-hover:text-blue-600">
                    {card.title}
                  </h3>
                  <p className="text-lead mb-12 leading-relaxed text-neutral-500">{card.description}</p>
                </div>
                <div className="flex items-center gap-3 text-sm font-medium">
                  Découvrir
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
