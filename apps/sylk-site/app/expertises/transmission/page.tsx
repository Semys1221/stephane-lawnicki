import { ExpertiseArticle } from "@/components/expertise-article";

export default function TransmissionPage() {
  return (
    <ExpertiseArticle
      title="Transmission et succession"
      subtitle="Préparez et sécurisez la transmission de votre patrimoine dans les meilleures conditions."
      paragraphs={[
        "La transmission d'un patrimoine est un moment clé qui nécessite une préparation rigoureuse. Anticiper les aspects juridiques et fiscaux permet de transmettre dans les meilleures conditions, en préservant l'équilibre familial et la pérennité des actifs.",
        "Notre cabinet vous accompagne dans l'organisation de votre succession : donation, pacte Dutreil, assurance-vie, démembrement de propriété. Chaque outil a ses spécificités et doit être choisi en fonction de votre situation personnelle et patrimoniale.",
      ]}
      heading="Une transmission maîtrisée"
      closing={[
        "Une stratégie de transmission efficace repose sur une vision à long terme et une connaissance fine du cadre juridique. Nous vous aidons à arbitrer entre les différents dispositifs pour optimiser la transmission de votre patrimoine.",
        "Notre mission est de vous permettre de transmettre sereinement, en garantissant la protection de vos proches et la valorisation de votre héritage.",
      ]}
    />
  );
}
