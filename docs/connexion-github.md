# Bouton « Se connecter avec GitHub » : installation

À faire une seule fois, par un propriétaire de l’organisation `moana-uga`. Ensuite, chaque membre de l’équipe « Bureau » se connecte à l’espace bureau d’un clic, sans créer de jeton.

Le bouton passe par un petit service gratuit, le *Sveltia CMS Authenticator* ([code source](https://github.com/sveltia/sveltia-cms-auth)), hébergé sur le compte Cloudflare de l’association, et par une *GitHub App* enregistrée dans l’organisation. Aucun mot de passe ni secret n’est stocké dans le dépôt.

Compter 20 minutes. Garder un éditeur de texte ouvert pour noter trois valeurs : l’adresse du service, l’identifiant de l’app (*Client ID*) et son secret.

## 1. Déployer le service sur Cloudflare

1. Créer un compte gratuit sur [cloudflare.com](https://dash.cloudflare.com/sign-up), de préférence avec l’adresse e-mail de l’association. Activer la double authentification.
2. Ouvrir le lien de déploiement : [deploy.workers.cloudflare.com/?url=https://github.com/sveltia/sveltia-cms-auth](https://deploy.workers.cloudflare.com/?url=https://github.com/sveltia/sveltia-cms-auth).
3. Suivre les écrans : relier le compte GitHub si Cloudflare le demande, garder le nom `sveltia-cms-auth`, puis déployer.
4. Dans le tableau de bord Cloudflare, *Workers & Pages* › `sveltia-cms-auth`. Noter l’adresse affichée, du type `https://sveltia-cms-auth.<nom>.workers.dev`. Si elle est désactivée, l’activer dans *Settings › Domains & Routes*.

## 2. Enregistrer la GitHub App dans l’organisation

1. Ouvrir ce lien, déjà prérempli pour `moana-uga` : [créer la GitHub App](https://github.com/organizations/moana-uga/settings/apps/new?name=Espace+bureau+MOANA&url=https://github.com/sveltia/sveltia-cms-auth&webhook_active=false&contents=write&pull_requests=write).
2. Modifier deux champs :
   - *GitHub App name* : « Espace bureau MOANA » (le nom doit être unique sur GitHub ; ajouter un mot si GitHub le refuse).
   - *Callback URL* : l’adresse du service suivie de `/callback`, par exemple `https://sveltia-cms-auth.<nom>.workers.dev/callback`.
3. Vérifier le reste : *Expire user authorization tokens* coché ; *Request user authorization (OAuth) during installation* et *Enable Device Flow* décochés ; *Webhook › Active* décoché ; *Repository permissions* : *Contents* en « Read and write », *Metadata* en « Read-only », *Pull requests* en « Read and write », rien d’autre ; *Where can this GitHub App be installed* : « Only on this account ».
4. *Create GitHub App*. Noter le *Client ID*.
5. Dans la barre latérale, *General* › *Client secrets* › *Generate a new client secret*. Noter le secret : GitHub ne le montre qu’une fois. Ne jamais l’envoyer par message ni le mettre dans le dépôt.
6. *Install App* › *Install* à côté de `moana-uga` › *Only select repositories* › `Moana` › *Install*.

## 3. Relier le service à l’app

Dans Cloudflare, `sveltia-cms-auth` › *Settings › Variables and Secrets* › *Add* :

| Nom | Valeur | Type |
|---|---|---|
| `GITHUB_CLIENT_ID` | le *Client ID* de l’étape 2 | Text |
| `GITHUB_CLIENT_SECRET` | le secret de l’étape 2 | **Secret** |
| `ALLOWED_DOMAINS` | `moana-uga.github.io` (ajouter le futur domaine de l’association, séparé par une virgule, le jour où le site change d’adresse) | Text |

Enregistrer et déployer.

## 4. Activer le bouton dans l’espace bureau

Envoyer l’adresse du service (`https://sveltia-cms-auth.<nom>.workers.dev`, jamais le secret) au développeur. Il l’ajoute dans `frontend/public/admin/config.yml`, sous `backend` :

```yaml
backend:
  name: github
  repo: moana-uga/Moana
  branch: main
  base_url: https://sveltia-cms-auth.<nom>.workers.dev
  auth_methods: [oauth, token]
```

Après la publication, l’écran de connexion propose « Se connecter avec GitHub ». La connexion par jeton reste possible en secours.

## Ensuite

- À la première connexion, GitHub demande à chaque personne d’autoriser « Espace bureau MOANA ». Un clic suffit.
- Seules les personnes qui ont l’accès en écriture au dépôt, c’est-à-dire l’équipe « Bureau », peuvent enregistrer.
- La connexion dure 8 heures et se renouvelle seule pendant 6 mois d’utilisation.
- Retirer quelqu’un de l’équipe « Bureau » lui coupe l’accès.
- Si le secret fuit : en générer un nouveau dans la GitHub App, le remplacer dans Cloudflare, puis supprimer l’ancien.
