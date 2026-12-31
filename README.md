# SYLK Conseils — monorepo

Quatre surfaces, un seul dépôt. Jusqu’au basculement, chaque application Next.js reste aussi déployable comme projet Vercel distinct. La cible est un projet Vercel unique (`stephane`) qui sert chaque hostname actuel.

| Dossier | Rôle | Hôtes actuels |
| --- | --- | --- |
| `apps/sylk-site` | Site vitrine | [sylk-site.vercel.app](https://sylk-site.vercel.app) — tout autre hôte, y compris `stephane.vercel.app`, retombe ici |
| `apps/strategie` | Rapport hebdomadaire de stratégie d’investissement | [sylk-strategie.vercel.app](https://sylk-strategie.vercel.app), [strategie.hercule.dev](https://strategie.hercule.dev) |
| `apps/reunion` | Salle de réunion visio | [sylk-reunion.vercel.app](https://sylk-reunion.vercel.app), [reunion.sylkconseils.com](https://reunion.sylkconseils.com) |
| `apps/strategie-legacy` | Page statique historique (`index.html`) | [strategie-investissement-cap-530k.vercel.app](https://strategie-investissement-cap-530k.vercel.app) |

Le site vitrine et les pages stratégie sont uniquement front. La salle de réunion est une application Next.js avec deux routes serveur pour synchroniser le thème (`GET`/`POST /api/theme`). La page historique ne sert que `/` et `/index.html` ; les autres chemins restent en 404.

Le site public [sylkconseils.com](https://www.sylkconseils.com) reste sur Wix pour l’instant.

## Prérequis

- Node.js 20 ou plus
- pnpm 10

```bash
pnpm install
```

## Lancer en local

Dans trois terminaux, ou un par application Next.js :

```bash
pnpm dev:site        # http://localhost:3000
pnpm dev:strategie   # http://localhost:3001
pnpm dev:reunion     # http://localhost:3002
```

La page historique s’ouvre telle quelle : `apps/strategie-legacy/index.html`.

`npx vercel@latest dev --local` démarre les quatre services. En développement, Vercel ignore les conditions `has.host` : le serveur local ne reproduit donc pas le routage par hostname.

## Qualité

```bash
pnpm lint
pnpm build
```

`pnpm build` compile les trois applications Next.js. `apps/strategie-legacy` n’a pas d’étape de build.

## Déploiement Vercel — projet unique `stephane`

Vercel Services (bêta) construit chaque dossier séparément et les publie dans un seul déploiement. Le fichier racine `vercel.json` déclare un service par application et envoie chaque hostname vers le service correspondant. Les chemins d’origine sont conservés : `/_next`, les fichiers `public`, et `/api/theme` arrivent inchangés dans le service choisi.

Créer le projet **`stephane`** dans l’équipe **evan-media** avec :

| Réglage | Valeur |
| --- | --- |
| Root Directory | racine du dépôt (`.`) |
| Framework Preset | Services |
| Node.js | 26.x |
| Install Command | laisser la détection pnpm (`pnpm install`) |
| Build Command | laisser vide / détection Services — ne pas forcer `pnpm build` au niveau projet |
| Output Directory | laisser la détection Services |
| Variables d’environnement | aucune |

Ne pas régler le Root Directory sur un dossier `apps/*` pour ce projet.

Après le premier déploiement, basculer chaque hostname vers `stephane` : le retirer de l’ancien projet, puis l’ajouter dans Settings → Domains. Un hostname n’appartient qu’à un projet à la fois. Les anciens projets peuvent ensuite être supprimés.

### Tester un hostname avant de déplacer le DNS

Les URL de preview (`*.vercel.app` générées) n’ont qu’un seul hôte : les règles `has.host` ne matchent pas, donc la preview sert le site vitrine. `vercel dev` ignore aussi `has`, donc le serveur local ne permet pas de tester un hostname.

Un domaine ne peut être attaché qu’à un seul projet. Pour tester un hostname de production avant le changement DNS :

1. Déployer `stephane`.
2. Retirer le domaine de l’ancien projet, puis l’ajouter à `stephane` sans modifier le DNS.
3. Interroger le nouveau déploiement en forçant la résolution vers Vercel :

```bash
curl -sS --resolve strategie.hercule.dev:443:$(dig +short cname.vercel-dns.com | head -1) \
  https://strategie.hercule.dev/
```

Tant que le DNS public pointe encore vers l’ancien projet, les navigateurs continuent d’atteindre l’ancien déploiement. Répéter pour chaque hostname, y compris les `*.vercel.app` à rattacher.

## Déploiement Vercel — projets actuels (jusqu’au basculement)

Les projets existants gardent **Root Directory = dossier de l’application**. Vercel lit alors le `vercel.json` de ce dossier, s’il existe, et ignore celui de la racine du dépôt. Ne pas changer leur Root Directory.

| Projet actuel | Root Directory |
| --- | --- |
| `sylk-site` | `apps/sylk-site` |
| `sylk-strategie` / stratégie | `apps/strategie` |
| `sylk-reunion` / réunion | `apps/reunion` |
| `strategie-investissement-cap-530k` | dépôt historique, page statique |

Pour chaque projet Next.js encore en service :

1. Framework : Next.js.
2. Build command : `pnpm build` (ou la commande Next.js par défaut).
3. Install command : `pnpm install`.
4. Node.js 26.x, pnpm 10.33.4.

### Variables d’environnement

- `apps/sylk-site` : aucune.
- `apps/strategie` : aucune.
- `apps/reunion` : aucune variable obligatoire. La salle rejoint `https://sylk-conseils.daily.co/sylk-decouverte` côté client, sans jeton serveur. Voir `apps/reunion/.env.example`.
- `apps/strategie-legacy` : aucune.

Ne jamais committer de secrets : ce dépôt est public.

## Contenu

Les textes du site vitrine reprennent les pages publiques actuelles. L’hébergement Wix, le CMS et l’admin de l’ancien dépôt ne sont pas repris.

`apps/strategie-legacy/index.html` est une copie octet pour octet de la page publique historique.
