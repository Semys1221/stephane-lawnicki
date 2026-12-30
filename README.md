# SYLK Conseils — monorepo

Trois applications indépendantes, chacune déployable comme projet Vercel distinct.

| Dossier | Rôle | Référence actuelle |
| --- | --- | --- |
| `apps/sylk-site` | Site vitrine statique | [sylkconseils.com](https://www.sylkconseils.com) (reste sur Wix pour l’instant) |
| `apps/strategie` | Rapport hebdomadaire de stratégie d’investissement | [strategie.hercule.dev](https://strategie.hercule.dev) |
| `apps/reunion` | Salle de réunion visio | [reunion.sylkconseils.com](https://reunion.sylkconseils.com) |

Le site vitrine et la page stratégie sont uniquement front. La salle de réunion est une application Next.js avec deux routes serveur minimales pour synchroniser le thème.

## Prérequis

- Node.js 20 ou plus
- pnpm 10

```bash
pnpm install
```

## Lancer en local

Dans trois terminaux, ou un par application :

```bash
pnpm dev:site        # http://localhost:3000
pnpm dev:strategie   # http://localhost:3001
pnpm dev:reunion     # http://localhost:3002
```

## Qualité

```bash
pnpm lint
pnpm build
```

## Déploiement Vercel

Créer **un projet Vercel par application**. Ne pas déployer le monorepo comme un seul site.

Pour chaque projet :

1. Importer ce dépôt.
2. Régler **Root Directory** sur le dossier de l’application :
   - `apps/sylk-site`
   - `apps/strategie`
   - `apps/reunion`
3. Laisser le framework détecté (Next.js).
4. Build command : `pnpm build` (ou la commande Next.js par défaut).
5. Install command : `pnpm install`.

### Variables d’environnement

- `apps/sylk-site` : aucune.
- `apps/strategie` : aucune.
- `apps/reunion` : aucune variable obligatoire. La salle rejoint `https://sylk-conseils.daily.co/sylk-decouverte` côté client, sans jeton serveur. Voir `apps/reunion/.env.example`.

Ne jamais committer de secrets : ce dépôt est public.

## Contenu

Les textes du site vitrine reprennent les pages publiques actuelles. L’hébergement Wix, le CMS et l’admin de l’ancien dépôt ne sont pas repris.
