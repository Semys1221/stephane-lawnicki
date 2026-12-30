import { ExpertiseArticle } from "@/components/expertise-article";

export default function RetraitePage() {
  return (
    <ExpertiseArticle
      title="Préparation et stratégie retraite"
      subtitle="Anticipez et construisez une stratégie retraite adaptée à vos objectifs de vie."
      paragraphs={[
        "La préparation de la retraite est un enjeu majeur pour les dirigeants et cadres supérieurs. Entre les régimes obligatoires et les dispositifs d'épargne individuelle, il est essentiel de définir une stratégie cohérente pour maintenir son niveau de vie et réaliser ses projets.",
        "Notre cabinet vous accompagne dans l'élaboration de votre stratégie retraite : optimisation des dispositifs PER et Madelin, arbitrage entre enveloppes fiscales, pilotage des revenus futurs et articulation avec votre patrimoine global.",
      ]}
      heading="Une approche prospective"
      closing={[
        "Chaque projet de retraite est unique. Nous réalisons avec vous une analyse prospective pour définir les leviers d'épargne et d'investissement les plus adaptés à votre horizon et à vos objectifs.",
        "Notre rôle est de vous donner les moyens de construire sereinement votre avenir, en conjuguant performance financière et sécurité patrimoniale.",
      ]}
    />
  );
}
