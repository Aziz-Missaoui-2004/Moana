# Espace bureau : modifier le contenu du site

Le bureau modifie le contenu du site depuis l’espace bureau, sans toucher au code. Le développeur n’intervient que pour une nouvelle section, un changement de design ou une nouvelle fonctionnalité.

## Ce qui se modifie

| Rubrique de l’espace bureau | Ce qu’elle change sur le site |
|---|---|
| Événements | Le prochain événement (accueil et Événements) et les listes d’événements |
| Équipe | Les cartes « Rencontrez l’équipe » de L’asso : prénom, rôle, photo, ordre, carte de la présidence |
| Pôles | La section « Nos pôles » de L’asso |
| Notre histoire | La frise de L’asso, la plus récente étape en haut |
| Partenaires | La bande de l’accueil et la page Partenaires, avec le logo de chaque partenaire (ou son nom s’il n’y a pas de logo) |
| Galerie | Les photos de la page Galerie |
| Page L’asso › Mot de la présidente | Le texte, la signature et le portrait |
| Textes des pages › Liens et coordonnées | Les liens Instagram et HelloAsso (adhésion, don, page), la clé du formulaire de contact, l’adresse postale de Contact et la phrase du pied de page |
| Textes des pages › Accueil, L’asso, Événements, Galerie, Partenaires, Contact | Les titres, phrases d’introduction et boutons de chaque page, les avantages de l’adhésion, les symboles du logo et les questions-réponses de Contact |
| Textes des pages › Accueil | Section par section, dans l’ordre de la page : le bandeau (titre, phrase, lien, photo), les chiffres, « Nos formats » (titre, phrase, et pour chaque format son titre, son mot arabe, sa phrase et sa photo), « Retour sur… » (titre, récit, citation, chiffres, photo), « Adhérer » (titre, texte, avantages, bouton, photo) et le titre des partenaires |
| Textes des pages › L’asso | L’ouverture (titre, signature, texte, photo de groupe), « Le nom et le logo » (titre, texte, symboles) et les titres et phrases des autres sections |

Restent dans le code : les noms du menu, les textes d’aide pour les lecteurs d’écran et la mise en page.

**Contenu de démonstration.** Chaque photo et chaque section de l’accueil et de L’asso a une case « de démonstration ». Cochée, l’élément ne s’affiche que sur le site de relecture, avec la mention « Photo de démonstration ». Décocher la case une fois la vraie photo ou les vrais chiffres en place. Une section vide (aucun format, aucun chiffre) disparaît du site.

**Écrire les textes.** Le mot مُعاوَنة, avec ou sans voyelles, prend tout seul la police calligraphique. Il suffit de taper une espace normale avant `?`, `!`, `:`, `;` et `»` : le site la remplace par une espace fine insécable, pour que le signe ne passe jamais seul à la ligne. Dans le titre du bandeau de l’accueil, un retour à la ligne commence la deuxième ligne. Un champ ne peut pas rester vide : l’enregistrement est alors refusé.

## Comment ça marche

- **Ouvrir l’espace bureau** : le lien « Espace bureau », à la fin du menu en haut de chaque page, ou directement [moana-uga.github.io/Moana/admin/](https://moana-uga.github.io/Moana/admin/index.html).
- **Se connecter** : « Se connecter avec un jeton d’accès ». Le jeton se crée une seule fois sur GitHub (voir plus bas). Il reste enregistré dans le navigateur utilisé.
- **Enregistrer** : chaque enregistrement est sauvegardé dans le dépôt GitHub, puis le site se republie tout seul en 1 à 2 minutes. L’historique garde chaque version : une erreur se rattrape.
- **Publié ou brouillon** : chaque fiche a une case « Publié ». Décochée, la fiche reste en brouillon. Tant que le site est en mode revue sur GitHub Pages, les brouillons et les contenus de démonstration restent visibles, pour la relecture du bureau. Sur le site public, seules les fiches publiées apparaîtront.
- **Photos** : envoyer la photo depuis le champ « Photo ». Le site la redimensionne et la compresse tout seul. Publier seulement des photos autorisées par les personnes reconnaissables et par leur auteur.
- **Logos des partenaires** : envoyer le logo officiel, fourni ou autorisé par le partenaire, dans le champ « Logo » de sa fiche. De préférence en PNG ou SVG sur fond transparent. Le logo garde ses couleurs sur une tuile claire. Sans logo, le nom du partenaire s’affiche à la place.
- **Événements passés** : un événement passe de lui-même dans « Passé » le lendemain de sa date. Le site est republié chaque nuit pour cela.
- **Événement majeur** (grand bloc « À la une » de l’accueil et de la page Événements) : le seul événement coché « Événement majeur », même s’il est passé ; son bouton Participer disparaît alors. Un seul à la fois : décocher l’ancien en cochant le nouveau (si plusieurs restent cochés, celui à la date la plus récente l’emporte). Sans case cochée, le bloc indique qu’aucun événement n’est à la une.
- **Fiche événement** : un clic sur une carte d’événement ouvre sa fiche, avec la date, l’heure, le lieu, la « Description détaillée » (ou la courte si elle est vide) et le bouton « Réserver sur HelloAsso » quand l’événement est à venir et a un lien d’inscription. Le bouton suit toujours le « Lien d’inscription », même sur un événement fictif.
- **Champs facultatifs** (heure, lieu, lien, photo, crédit, description détaillée) : on peut les laisser vides ou les vider, la publication ne bloque pas.
- **Liens** : un lien tapé sans `https://` (par exemple `helloasso.com/…`) est complété tout seul.

## Créer le jeton d’accès (une fois)

Chaque membre du bureau utilise son propre compte GitHub, jamais un compte partagé. Il doit être membre de l’organisation `moana-uga` et faire partie de l’équipe « Bureau », qui a l’accès *Write* au dépôt `moana-uga/Moana`.

1. Sur GitHub : *Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token*. La fenêtre de connexion de l’espace bureau propose aussi un lien direct.
2. Nom : « Espace bureau MOANA ». Expiration : jusqu’à la fin du mandat.
3. *Resource owner* : `moana-uga`. *Repository access* : seulement `moana-uga/Moana`.
4. *Permissions › Contents* : « Read and write ». Rien d’autre.
5. Si l’organisation demande une approbation, un propriétaire de `moana-uga` valide le jeton dans *Settings › Personal access tokens › Pending requests*.
6. Copier le jeton et le coller dans l’espace bureau. Ne le partager avec personne. En cas de doute, le supprimer sur GitHub et en créer un autre.

## Ajouter ou retirer un membre du bureau

- **Ajouter** : un propriétaire de `moana-uga` invite le compte GitHub de la personne dans *People › Invite member*, puis l’ajoute à l’équipe « Bureau ». La personne accepte l’invitation reçue par e-mail, puis crée son jeton (ci-dessus).
- **Retirer** : la retirer de l’équipe « Bureau », ou de l’organisation. Son jeton cesse aussitôt de fonctionner.
- Garder au moins deux propriétaires (*Owner*) dans l’organisation, pour ne jamais dépendre d’une seule personne.

## Formulaire de contact

Les messages du formulaire de la page Contact arrivent dans la boîte **Moana.uga@hotmail.com**, par le service gratuit [Web3Forms](https://web3forms.com) (250 messages par mois). Chaque message arrive avec l’objet choisi par l’expéditeur (« Site MOANA : … », précédé de « [ORG] » si l’expéditeur représente un organisme, pour les repérer et les filtrer) et contient son prénom, son adresse e-mail et s’il représente un organisme : répondre directement au message suffit.

Relier le formulaire, une fois :

1. Sur [web3forms.com](https://web3forms.com), saisir `Moana.uga@hotmail.com` et demander une clé (*Create Access Key*).
2. Ouvrir le mail reçu dans cette boîte et copier la clé (une suite de lettres et de chiffres).
3. Dans l’espace bureau, *Textes des pages › Liens et coordonnées › Clé du formulaire de contact* : coller la clé, enregistrer.

Pour l’instant, la clé en place est celle du développeur : les messages arrivent dans sa boîte, le temps de tester. Dès que le bureau a accès à `Moana.uga@hotmail.com`, créer une clé pour cette boîte (étapes ci-dessus) et remplacer l’ancienne.

Cette clé n’est pas un mot de passe : elle sert seulement à désigner la boîte de réception et peut figurer dans le code de la page. Pour changer de boîte, créer une clé pour la nouvelle adresse et remplacer l’ancienne. Sans clé, le formulaire invite à écrire sur Instagram. Vérifier de temps en temps le dossier « Courrier indésirable » de la boîte.

## Pour le développeur

- Les fiches sont des fichiers YAML dans `frontend/src/content/<rubrique>/`, un par élément. Les textes des pages sont dans `frontend/src/content/pages/`, un fichier par page, lus par `frontend/src/lib/pages.ts` et affichés avec le composant `MoanaText` (police de مُعاوَنة, espaces fines, retours à la ligne). Leurs champs sont définis dans `frontend/src/content.config.ts` et doivent correspondre à `frontend/public/admin/config.yml` (Sveltia CMS).
- `frontend/src/lib/content.ts` lit les fiches pour les composants et masque hors mode revue celles qui ne sont pas publiées.
- Les photos envoyées vont dans `frontend/src/assets/uploads/` et sont notées `/uploads/<fichier>` dans les fiches. Une photo absente fait échouer la compilation, avec le nom de la fiche concernée.
- Ajouter une rubrique : un dossier dans `src/content`, une collection dans `content.config.ts`, la même dans `config.yml`, puis la lecture dans `lib/content.ts`.
- Essai en local, dans Chrome ou Edge : `npm run dev`, ouvrir `http://localhost:4321/admin/index.html` et choisir « Travailler avec un dépôt local ». Les fichiers sont modifiés sur le disque, sans commit.

## Pas prévu pour l’instant

Il n’y a ni base de données ni serveur : le contenu est petit, change peu et n’a qu’une personne pour le modifier. Les adhésions et les paiements restent sur HelloAsso. Une base de données deviendra utile si le site doit enregistrer des données envoyées par les visiteurs, par exemple des inscriptions ou un espace adhérent. Les fiches étant déjà structurées, elles pourront alors y être importées.
