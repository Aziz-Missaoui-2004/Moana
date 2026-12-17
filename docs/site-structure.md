# Structure et contenu du site MOANA

## Décisions adoptées

- **Retour à l’accueil.** Le logo en haut à gauche mène à l’accueil depuis chaque page.
- **Accueil et L’association.** Deux pages distinctes. L’accueil présente brièvement MOANA et oriente vers ses activités. L’association développe sa mission, son identité et les personnes qui la font vivre.
- **Pied de page commun.** Toutes les pages publiques affichent le même pied de page, avec le même contenu et les mêmes liens. Il est intégré au layout public sous forme d’un composant Astro partagé. Le lien « Faire un don » ouvre le formulaire HelloAsso. « Proposer un partenariat » mène à la section du même nom de la page Partenaires.
- **Équipe et partenaires.** « Notre équipe » et « Partenaires » sont deux sections de présentation de l’association.
- **Première lecture.** Chaque section montre d’abord l’information qui aide à comprendre ou qui donne envie d’en savoir plus. Utiliser un titre précis, une introduction courte si utile et un lien explicite si une suite existe.

## Ordre de travail pour les pages publiques

1. **Architecture.** Donner une mission à chaque page et décider ce qui doit être visible dès l’accueil et ce qui mérite une page dédiée. Définir les sections et leur ordre à partir du parcours du visiteur.
2. **Contenu.** Éprouver la structure avec une accroche, une fiche événement réelle et une action claire. Revoir les sections qui se répètent ou pour lesquelles il manque de matière.
3. **Mise en page.** Tester le parcours sur ordinateur et sur téléphone, avec une attention particulière au téléphone. Utiliser des titres et des textes de longueur réaliste. Vérifier ce qu’on comprend au premier écran et comment on accède à l’étape suivante.
4. **Couleurs.** Reprendre la discussion sur la palette après avoir fixé l’architecture et éprouvé la mise en page. Évaluer sur une page complète le repère proposé d’environ 75 % de surfaces claires et 25 % de bandes vertes, au sein d’un thème unique.

## Langues et traduction

- Tous les textes de l’interface doivent pouvoir être localisés. Les langues et les traductions à publier seront choisies selon les besoins de MOANA.
- Les mots et expressions écrits explicitement en arabe dans le contenu source, comme **مُعاوَنة**, conservent leur graphie dans chaque version. Si le contenu donne une explication ou une traduction du sens à côté, cette explication peut être localisée.
- Les phrases sont traduites comme des unités complètes. Les passages arabes conservés peuvent être repositionnés dans la phrase selon la grammaire de la langue cible.
- L’interface conserve son ordre de lecture et sa hiérarchie. Les textes peuvent prendre plus de lignes et certaines dispositions s’inversent selon le sens de lecture. Voir les [règles de mise en page](../design/DESIGN.md#langues-et-mise-en-page).

## Page « Accueil »

### Ordre de référence

L’accueil aide une personne qui découvre MOANA à comprendre ce que fait l’association, à trouver une activité qui l’intéresse, puis à décider si elle souhaite adhérer.

Consulter cette rubrique à chaque décision sur l’accueil. Si Aziz fixe une exigence sur l’ordre, le rôle ou le contenu des sections, l’inscrire ici. Pour une mise en page ou une interaction, consigner la règle dans le [système de design](../design/DESIGN.md) et ajouter un renvoi ici si elle concerne la structure de l’accueil. En l’absence de nouvelle exigence, comparer le résultat réalisé à cet ordre et au rôle prévu pour chaque section. Signaler les écarts et les laisser en discussion jusqu’à validation.

1. **MOANA en une phrase.** Garder l’accroche actuelle. Présenter les activités de l’association étudiante autour de la culture arabe à l’Université Grenoble Alpes. Le lien « Découvrir l’asso » mène à la page de présentation. Ce premier écran prévoit une photo de l’équipe, selon la [composition du bandeau](../design/DESIGN.md#accueil).
2. **MOANA en chiffres.** Présenter des indicateurs significatifs et vérifiés, avec une période et une source. Les indicateurs retenus pour la maquette sont les abonnés Instagram, les membres actifs et les événements organisés par année universitaire. La maquette reprend « +800 » pour Instagram, chiffre donné par Aziz à dater et vérifier avec le bureau. Les deux autres valeurs restent à renseigner. La [bande de chiffres](../design/DESIGN.md#bande-de-chiffres) est visible en aperçu pendant la validation des données.
3. **Le prochain rendez-vous.** Après la bande de chiffres, reprendre le même bloc « Prochain événement » que sur la page Événements. Mettre en avant un seul événement, celui que le bureau coche « Événement majeur », avec son titre, sa date, son lieu, le public concerné et un lien vers les détails ou l’inscription. Entre deux annonces, montrer un événement passé documenté et renvoyer vers la page Événements.
4. **MOANA en images, si la section apporte un aperçu supplémentaire.** Présenter une ou deux photos autorisées, avec une légende qui situe l’activité. Reporter cette section si le bloc précédent montre déjà suffisamment les activités ou si les photos restent à valider.
5. **Deviens membre.** Titre « La porte est ouverte ». Rappeler que مُعاوَنة signifie « entraide », expliquer ce que la cotisation finance et comment les membres peuvent s’impliquer. Garder le bouton « Adhérer sur HelloAsso ». Une photo de membres réunis, autorisée, accompagnera l’appel ; en attendant, une photo de démonstration s’affiche en aperçu de revue. Afficher les tarifs et modalités une fois confirmés.
6. **Pied de page commun.** Donner accès à Instagram, à la FAQ, au don et à la prise de contact pour un partenariat.

### Pistes à discuter

- Préciser l’accroche si le bureau confirme un fait qui distingue MOANA.
- Examiner la place d’un aperçu des partenaires sur l’accueil.

### Nouvelles sections proposées — à discuter

Propositions de décembre 2026. Aucune n’est adoptée. « Nos formats », « Retour sur… » et « Ils nous soutiennent » sont prototypées en aperçu de revue avec un contenu de démonstration. Une section n’est publiée qu’avec des données réelles, datées et autorisées : sans elles, elle attend. Les données à réunir sont listées dans [Préparer le site avec le bureau](bureau-site.md#données-à-réunir-pour-laccueil-et-lasso).

| Place proposée | Section | Rôle | Contenu |
|---|---|---|---|
| Après « Le prochain rendez-vous » | **Nos formats** | Montrer la variété des activités | Deux ou trois formats variés au maximum, chacun avec une photo réelle, un titre et une phrase de présentation, la photo alternant à droite puis à gauche. Remplace l’idée de « MOANA en images ». |
| Après « Nos formats » | **Retour sur…** | Prouver par un temps fort | Une grande photo, deux chiffres vérifiés et une citation réelle d’une personne présente. Exemple à confirmer : Moana Got Talent. |
| Dans « Deviens membre » | **Second chemin** | S’impliquer sans adhérer d’abord | Un lien « Rejoindre le bureau ou devenir bénévole » sous le bouton HelloAsso, et ce que la cotisation finance concrètement. |
| Avant le pied de page | **Ils nous soutiennent** | Crédibilité | Logos des partenaires confirmés sur un ruban vert qui défile, avec renvoi vers Nos partenaires quand la page existera. Prototypé avec des logos fictifs. |

**Chiffres à privilégier dans « MOANA en chiffres ».** Trois au maximum, chacun daté et sourcé. Proposition : événements organisés depuis la création, participants cumulés ou plus grande soirée, pays ou cultures représentés parmi les membres (total issu d’un sondage anonyme). Les abonnés Instagram restent une alternative.

## Page « L’association » — contenu à discuter

| Section | Information à mettre en avant | Suite possible |
|---|---|---|
| Présentation | Ce que fait MOANA à l’UGA et à qui l’association s’adresse | Découvrir ses activités |
| Identité et histoire | Le sens de مُعاوَنة, l’entraide et les origines de MOANA | Comprendre l’histoire du nom et du logo |
| Activités | Exemples qui montrent comment la mission se traduit sur le campus | Voir les événements |
| Notre équipe | Les personnes ou rôles qui font vivre l’association, avec les informations autorisées | Découvrir comment s’impliquer |
| Partenaires | Un aperçu des partenaires confirmés ou d’une collaboration concrète | Voir la page Partenaires proposée |

Les exemples de contenu et les liens de suite sont des pistes. L’ordre exact et les sous-sections seront précisés lors de la discussion de chaque page.

### Ordre et sections proposés — à discuter

Proposition de décembre 2026, à valider avec le bureau. Elle précise le tableau ci-dessus.

1. **Mission.** Titre « La culture arabe sur le campus », la mention « Présidente & Fondatrice : Aïsha », une phrase sur la création de Moana à l’UGA en 2023 et le logo à droite, selon la [composition de la section](../design/DESIGN.md#la-culture-arabe-sur-le-campus). Les trois valeurs (Transmettre, Rassembler, S’entraider) sont retirées.
2. **Le nom et les symboles.** Section existante : مُعاوَنة, l’olivier, les vagues.
3. **Le mot de la présidente.** Texte de 60 à 80 mots écrit par elle, entre guillemets à gauche, signé du prénom, du nom, du rôle et de l’année ; son portrait à droite, selon la [composition de la section](../design/DESIGN.md#le-mot-de-la-présidente). Prototypée en aperçu de revue avec un texte de démonstration signé « Aïsha, Présidente & Fondatrice de Moana ».
4. **Notre histoire.** Frise des dates clés, de la plus récente à la fondation, selon la [composition de la frise](../design/DESIGN.md#notre-histoire). Seule la fondation par Aïsha en 2023 est réelle (le 5 décembre 2023 reste à confirmer) ; les quatre autres étapes sont de démonstration en aperçu de revue.
5. **Nos pôles.** Chaque pôle avec son nom arabe, son nom français et une phrase sur son rôle, puis un lien « Écrire au bureau » pour en rejoindre un, selon la [composition des pôles](../design/DESIGN.md#nos-pôles). Prototypée en aperçu de revue avec Musique et Événementiel (cités par Aziz, à confirmer) et deux pôles fictifs, Cinéma et Communication.
6. **Le bureau.** Titre « Rencontrez l’équipe ». Une carte rectangulaire par membre : photo sur la moitié haute, prénom, puis rôle. Sans photo autorisée, un portrait neutre remplace la photo. Les cartes défilent en bande, selon la [composition du bureau](../design/DESIGN.md#rencontrez-léquipe). Prototypée en aperçu de revue avec Aïsha, présidente et fondatrice, puis « Membre 2 » à « Membre 7 ». Fiche à remplir : [fiche membre](../templates/member.md).

Écartés : une section Partenaires, qui a sa propre page et une bande sur l’accueil ; une section « S’impliquer », remplacée par le bouton « Écrire au bureau » des pôles ; une phrase personnelle par membre sur les cartes de l’équipe, pas utile pour le moment ; les témoignages anonymes ou réécrits, les compteurs de chiffres animés et les logos sans collaboration réelle.


Les informations et validations attendues pour les deux pages sont suivies dans [Préparer le site avec le bureau](bureau-site.md).

## Navigation

Le logo renvoie à l’accueil. Les entrées suivent cet ordre : « L’asso », « Nos événements », « Galerie », « Nos partenaires », « Contact », « Adhérer ». « Galerie » est le libellé de travail. « L’asso » ouvre `/asso`, « Nos événements » ouvre `/evenements/`, « Galerie » ouvre `/galerie`, « Nos partenaires » ouvre `/partenaires`, « Contact » ouvre `/contact/` et « Adhérer » ouvre directement le formulaire d’adhésion HelloAsso de MOANA (`/associations/moana/adhesions/moana`), comme le bouton « Adhérer sur HelloAsso » de l’accueil.

La [note sur Assas Monde Arabe](../design/references/assas-navigation.md) conserve la comparaison et les propositions initiales.

## Page « Événements »

Le lien « Événements » du header mène à `/evenements/`. La page présente deux sections.

1. **Prochain événement.** En tête de page, afficher le titre, la date, le lieu, les informations utiles et le bouton « Participer ». Quand aucune date n’est annoncée, afficher un message et garder les archives accessibles.
2. **Nos événements.** Une rangée horizontale réunit les événements à venir par date croissante, y compris l’événement mis en avant, puis les événements passés. Seuls les événements illustrés apparaissent. Les cartes passées portent la pastille « Passé ». La rangée affiche les cinq premiers événements. « Voir tous les événements » ouvre la grille complète sur `/evenements/tous/`, avec un groupe par année de la plus récente à la plus ancienne, avec un lien de retour vers la rangée.

Le défilement horizontal reste limité à la rangée, accessible au toucher et au clavier. L’accueil renvoie vers cette page avec son lien « Voir nos événements ». La destination exacte du bouton « Participer » sera définie avec MOANA.

## Page « Partenaires »

MOANA a peu de partenaires déclarés, en dehors de l’Université Grenoble Alpes. La page reste donc simple : le bandeau de titre, « Ils nous accompagnent » avec une phrase d’introduction, une rangée défilante de cartes de logos de tous types (université, associations, commerces, artistes), puis « Proposer un partenariat », qui mène à Contact. Les formes de partenariat (soutien en nature, co-organisation, soutien financier) sont écartées pour le moment. Les partenaires viennent de la même liste que la bande « Ils nous soutiennent » de l’accueil (rubrique Partenaires de l’[espace bureau](espace-bureau.md)). En aperçu de revue, ce sont des logos dessinés pour la démonstration, sans mention visible ; seule l’UGA est un vrai partenaire, et son vrai logo ne s’affichera qu’avec son accord. Sans partenaire, la page annonce que la liste arrive.

## Page « Contact »

Le panneau « Nous trouver » présente l’adresse postale, l’adresse e-mail de l’association (Moana.uga@hotmail.com, modifiable dans l’espace bureau) et les liens Instagram et HelloAsso. Le compte TikTok reste à confirmer avec le bureau. Le formulaire ne demande pas d’adresse e-mail : il ouvre la messagerie du visiteur avec son message, adressé à la boîte de l’association, qui reçoit ainsi l’adresse de l’expéditeur pour répondre.

Les questions fréquentes suivent le formulaire sur Contact. L’ancre directe est `/contact/#faq`.
