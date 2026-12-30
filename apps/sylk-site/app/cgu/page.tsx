import { PageHero } from "@/components/page-hero";

const SECTIONS = [
  {
    title: "Objet",
    body: "Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation du site internet de SYLK Conseils, ci-après dénommé « le Site ». En accédant au Site, vous acceptez sans réserve les présentes CGU.",
  },
  {
    title: "Accès au Site",
    body: "Le Site est accessible gratuitement à tout utilisateur disposant d'un accès à Internet. Tous les frais relatifs à l'accès au réseau, qu'ils soient matériels ou logiciels, sont exclusivement à la charge de l'utilisateur.",
  },
  {
    title: "Propriété Intellectuelle",
    body: "L'ensemble du contenu du Site (textes, graphismes, logos, images, vidéos) est la propriété exclusive de SYLK Conseils, sauf mention contraire. Toute reproduction, distribution, modification ou exploitation de tout ou partie du Site sans l'autorisation écrite préalable de SYLK Conseils est strictement interdite.",
  },
  {
    title: "Données Personnelles",
    body: "Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données personnelles. Vous pouvez exercer ces droits en nous contactant à l'adresse email : direction@sylkconseils.com.",
  },
  {
    title: "Cookies",
    body: "Le Site peut utiliser des cookies techniques nécessaires à son bon fonctionnement. Des cookies analytiques peuvent également être utilisés, sous réserve de votre consentement préalable. Vous pouvez à tout moment paramétrer vos préférences en matière de cookies.",
  },
  {
    title: "Responsabilité",
    body: "SYLK Conseils s'efforce d'assurer l'exactitude et la mise à jour des informations publiées sur le Site. Toutefois, SYLK Conseils ne saurait garantir l'exhaustivité ou l'absence de modification par un tiers. La responsabilité de SYLK Conseils ne peut être engagée en cas de préjudice résultant de l'utilisation du Site.",
  },
  {
    title: "Liens Hypertextes",
    body: "Le Site peut contenir des liens vers des sites tiers. SYLK Conseils n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou à leur accessibilité.",
  },
  {
    title: "Droit Applicable",
    body: "Les présentes CGU sont soumises au droit français. En cas de litige, les tribunaux compétents seront ceux du ressort du siège social de SYLK Conseils.",
  },
];

export default function CguPage() {
  return (
    <div className="bg-white">
      <PageHero title="Conditions Générales d'Utilisation" />
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-neutral-700">
          {SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3">
              <h2 className="heading-4 text-black">{section.title}</h2>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
