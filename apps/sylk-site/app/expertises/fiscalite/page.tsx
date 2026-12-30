import { ExpertiseArticle } from "@/components/expertise-article";

export default function FiscalitePage() {
  return (
    <ExpertiseArticle
      title="Optimisation et stratégie fiscale"
      subtitle="Une ingénierie fiscale rigoureuse pour maîtriser votre charge d'impôt dans le respect du cadre légal."
      paragraphs={[
        "Pour un dirigeant ou un cadre supérieur, la charge fiscale représente souvent le premier poste de dépense. Une approche proactive de la fiscalité permet d'optimiser cette situation et de réorienter les capitaux vers des objectifs patrimoniaux structurants.",
        "Notre cabinet vous accompagne dans l'identification et la mise en œuvre des dispositifs légaux adaptés à votre situation : optimisation de l'impôt sur le revenu, gestion des plus-values, stratégie de rémunération, fiscalité immobilière et internationale.",
      ]}
      heading="Une démarche structurée"
      closing={[
        "L'optimisation fiscale repose sur une planification rigoureuse et une connaissance approfondie des textes en vigueur. Notre rôle est de vous apporter une vision claire des options disponibles et de leurs implications.",
        "Nous construisons avec vous une stratégie fiscale cohérente, évolutive et adaptée à l'ensemble de vos objectifs patrimoniaux, professionnels et familiaux.",
      ]}
    />
  );
}
