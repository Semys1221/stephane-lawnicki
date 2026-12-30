import { ExpertiseArticle } from "@/components/expertise-article";

export default function PatrimoinePage() {
  return (
    <ExpertiseArticle
      title="Gestion et structuration patrimoniale"
      subtitle="Une approche globale pour construire, sécuriser et transmettre votre patrimoine."
      paragraphs={[
        "La gestion de patrimoine ne se limite pas à une simple allocation d'actifs. Elle nécessite une vision globale intégrant les dimensions fiscales, juridiques, financières et familiales propres à chaque situation.",
        "Notre cabinet vous accompagne dans la structuration de votre patrimoine privé et professionnel : choix des véhicules d'investissement, optimisation de l'endettement, diversification des actifs, préparation de la retraite et organisation de la transmission.",
      ]}
      heading="Une stratégie sur mesure"
      closing={[
        "Chaque situation patrimoniale est unique. Nous construisons avec vous une stratégie personnalisée, fondée sur une analyse approfondie de vos objectifs, de votre profil de risque et de vos contraintes.",
        "Notre mission est de vous apporter les clés pour prendre les décisions les plus adaptées à votre situation, dans une perspective de long terme.",
      ]}
    />
  );
}
