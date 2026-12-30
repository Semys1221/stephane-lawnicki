export type WeekId = 1 | 2;

export const WEEK_PROGRESS: Record<WeekId, number> = {
  1: 0.5,
  2: 100 / 6,
};

export const TOTAL_TICKS = 75;

export const WEEKS: Record<
  WeekId,
  { html: string }
> = {
  1: {
    html: `Dès le lendemain du paiement lundi, nous avons lancé notre prospection par cold email et réalisé <strong>3 rendez-vous avec des ostéopathes</strong>, mais nous avons stoppé cette cible dès mercredi car leur trésorerie était insuffisante pour mobiliser l'apport minimal de <strong>50 000 €</strong>. Nous avons immédiatement pivoté vers les dirigeants du BTP avec <strong>2 rendez-vous en visio vendredi</strong> : notre offre gagnant-gagnant (accès à un réseau apporteur de chantiers en échange d'un investissement au cabinet) a été très bien comprise, mais la distance de la visio freine la confiance nécessaire pour engager 50 000 €. En une semaine et <strong>5 rendez-vous au total</strong>, nous avons donc validé le modèle et passons désormais aux <strong>rendez-vous en présentiel à notre cabinet de Lyon</strong> pour maximiser la confiance et les signatures, tout en maintenant notre calendrier de <strong>30 à 45 jours</strong> pour les premiers placements jusqu'à l'objectif final de <strong>530 000 € d'apport</strong>.`,
  },
  2: {
    html: `En semaine 2, nous avons poursuivi sur la cible des dirigeants du BTP et <strong>booké 3 nouveaux rendez-vous</strong>. Avant chaque rendez-vous, nous avons mené un <strong>bref appel téléphonique de qualification</strong> pour nous assurer de la qualité du prospect et lui transmettre nos coordonnées si nous étions satisfaits. Résultat : <strong>les 3 prospects ont décroché</strong>, ce qui confirme l'efficacité de notre prospection, mais tous <strong>doutent encore de l'offre</strong>, en particulier lorsque l'apport de <strong>50 000 €</strong> est annoncé dès le téléphone. Le constat est clair : nous savons générer des rendez-vous, mais nous devons encore gagner en maîtrise de la conversation téléphonique pour ne plus perdre la confiance du prospect à cette étape. Avec <strong>8 rendez-vous depuis le lancement</strong>, nous conservons ce modèle la semaine prochaine en <strong>retravaillant notre discours téléphonique</strong>, tout en maintenant notre calendrier de <strong>30 à 45 jours</strong> vers l'objectif final de <strong>530 000 € d'apport</strong>.`,
  },
};
