---
title: Notes de révision du RAAM&nbsp;1.1 vers RAAM&nbsp;2
---

Le [RAAM 2](../raam2/) est le référentiel d’accessibilité luxembourgeois dédié aux apps mobiles qui couvre l’ensemble des exigences de la norme européenne [EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) en vigueur dans toute l’Europe en 2027.

Il s’agit d’une mise à jour du [RAAM&nbsp;1.1](../raam1.1/), lui-même dérivé du [RAAM&nbsp;1](../raam1/).

Le RAAM&nbsp;1.1 dispose de ses propres [notes de révision](../raam1.1/notes-revision.html).

L’ensemble des évolutions réalisées entre les versions 2 et 1.1 seront prochainement détaillées ci-dessous.

Dans cette attente, retrouvez les correspondances entre ces versions dans la page des [Correspondances](../raam2/mapping.html).

## Contexte et principes de la mise à jour

Cette mise à jour a été réalisée en suivant 3 objectifs principaux. 

### Intégrer EN 301 549 V4

Le premier objectif a été l’intégration de la nouvelle version de la norme européenne (V4). À ce titre, on peut citer les faits marquants de cette mise à jour : 

- La thématique « Communication bidirectionnelle en temps réel et conversation totale » (anciennement Communication en temps réel) a été très largement modifiée dans la version 4, la thématique correspondance du RAWeb l’a donc été tout autant. 
- La thématique sur les outils d’édition n’a pas évolué, les attendus sont identiques.
- La thématique sur la documentation s’est retrouvée restreinte, dans la norme pour certains critères, aux produits et services. 
- L’intégration de 5 nouveaux critères WCAG 2.2 applicables aux applications mobiles.

### S’aligner plus directement avec la norme

Le second objectif était de **permettre une lecture plus directe de la norme et des WCAG depuis les critères du référentiel**. Un travail important de refonte a donc été entrepris pour séparer les exigences au sein d’un même critère qui étaient liées à des critères différents de la norme. Par exemple, le critère des titres (7.1 dans le RAAM 1.1) s’évalue maintenant au travers de deux critères du RAAM 2 (7.1 et 7.2). Les attendus ne sont pas différents dans la très grande majorité des cas (par exemple, aucune différence sur l’état de conformité pour un même site évalué avec les deux critères).

Pour éviter que cette atomisation ne fasse perdre l’intérêt du référentiel, des choix ont été faits de ne pas éclater outre mesure les critères et en de rares cas, certains rapprochements avec des critères de la norme peuvent ne pas être exacts.

### Faire évoluer l’existant

Enfin, comme à chaque mise à jour, les retours des utilisateurices du référentiel ont été traités et pris en compte le cas échéant. 

De plus, le travail de réécriture a mis à jour un certain nombre d’incohérences ou de manquements dans le RAWeb. Ainsi, le critère 5.3 en RAAM 1.1 des changements de contexte est transformé en 2 critères distincts (5.7 et 5.8) parce qu’il était lié à 2 critères de succès WCAG différents (<em lang="en">On input</em> et <em lang="en">On focus</em>). Cette réécriture a montré que le critère RAAM 1.1 n’était pas une transposition fidèle. En effet, pour toutes les situations de changement de contexte (focus ou changement de paramètre), RAAM 1.1 autorisait comme solution l’avertissement préalable de l’utilisateur. Or, cette condition de conformité n’est associée qu’aux changements de contexte initié par un changement de paramètre.

Le reste de la note de révision revient sur les changements majeurs. Tous les changements ne seront pas discutés ou pas en détail, pour éviter de rendre cette note de révision inutilisable. Les tableaux de correspondances vous permettent de mieux appréhender l’évolution du référentiel en saisissant précisément ce qu’est devenu un critère RAAM 1.1 dans le RAAM 2.

## Vue globale de la mise à jour

La mise à jour RAWEB 2 peut se résumer rapidement en quelques chiffres : 

- 32 nouveaux critères
- 16 nouveaux tests
- 2 critères supprimés
- 46 nouvelles entrées de glossaire
- 4 entrées de glossaire supprimées

En termes de fonctionnalités, le référentiel évolue également. On peut noter : 

- Depuis le glossaire, chaque entrée de glossaire dispose dorénavant de la liste des critères et entrées de glossaire dans lesquels elle est citée. Cette liste est positionnée à la fin de la définition.
- Pour illustrer l’alignement désiré avec la norme, il est possible d’afficher le référentiel par critères de la norme (Page [Critères / norme EN 301 549](criteres-en.html)).
- [Deux tableaux de correspondances](mapping.html) : 
	- Un tableau RAAM 1.1/RAAM 2 qui offre une vue détaillée du devenir de chacun des tests et critères du RAAM 1.1 dans le RAAM 2.
	- Un tableau RAAM 2 / WCAG 2.2 / EN 301 549 V4 qui offre une liste de correspondances précise entre les différents documents normatifs.

## Critères et tests 

### Évolutions transverses : nom et description accessible

L’ensemble du référentiel a été réécrit pour s’aligner avec les appellations normées dans les WCAG 2.2 : 
- nom accessible : ce nom a remplacé notamment les occurrences de « intitulé », « étiquette ou encore « alternative textuelle. Le glossaire a été enrichi pour documenter au mieux ces éléments (voir notamment [Nom accessible](glossaire.html#nom-accessible) et les définitions spécifiques pour les images, liens, champs de formulaires, etc., qui décrivent l’algorithme de calcul du nom accessible).
- description accessible : cette notion est introduite, bien que déjà présente dans le RAAM 1.1, elle est mieux formalisée dans cette réécriture (voir notamment [Description accessible](glossaire.html#description-accessible) qui décrit l’algorithme de calcul de la description accessible). 

### Introduction d’un principe général sur les alternatives

La méthodologie généralise la possibilité de recourir à une [alternative à une partie du contenu (contenu alternatif)](methodologie.html/#alternative-a-une-partie-du-contenu-contenu-alternatif).

### 5 nouveaux critères issus des critères de succès WCAG 2.2

- [8.6](raam2-poc.html#critere-8-6) (WCAG 2.4.11) Chaque composant d’interface pouvant être recouvert par du contenu créé par l’auteur est-il au moins partiellement visible lorsqu’il reçoit le focus du clavier ?
- [8.10](raam2-poc.html#critere-8-10) (WCAG 2.5.8) Chaque cible a-t-elle une taille d’au moins 24 par 24 pixels CSS pour tout dispositif de pointage (hors cas particuliers) ?
- [9.16](raam2-poc.html#critere-9-16) (WCAG 3.3.7) Chaque saisie d’information redondante, dans un même processus, est-elle facilitée (hors cas particuliers) ?
- [11.6](raam2-poc.html#critere-11-6) (WCAG 2.5.7) Dans chaque écran, les fonctionnalités utilisables ou disponibles au moyen d’un mouvement de glissement peuvent-elles être également disponibles au moyen d’un geste simple (hors cas particuliers) ?
- [11.14](raam2-poc.html#critere-11-14) (WCAG 3.3.8) Pour chaque étape d’un processus d’authentification, aucun test cognitif n’est requis, à moins que le test réponde à l’une des exigences suivantes. Cette règle est-elle respectée ?

Note : le critère WCAG 3.2.6 Aide cohérente ne s’applique pas en contexte mobile.


## Principales évolutions des critères par thématiques

### Images

#### Nouveaux tests

Le RAAM 2 généralise l’évaluation de la description accessible des images lorsqu’elle est présente, en plus du nom accessible. Les tests [1.3.3](criteres.html#test-1-3-3) et [1.4.2](criteres.html#test-1-4-2) sont ainsi ajoutés.


### Couleurs

Le critère de l’information par la couleur a été divisé en deux critères [2.1](criteres.html#critere-2-1) et [2.2](criteres.html#critere-2-2) distincts (pour répondre à l’objectif d’alignement avec les critères de la norme). Les exigences restent les mêmes.

Le critère qui évalue les liens en environnement de texte, dans la thématique « Présentation » du RAWEB 1.1, intègre le critère 2.1 en tant que test. L’exigence reste la même.

### Multimédia

#### Nouveau critère 

Le critère [4.8](criteres.html#critere-3-8) est ajouté pour évaluer la synchronisation de l’audiodescription.

#### Nouveau test 

Les critères évaluant la présence d’une audiodescription ([3.6](criteres.html#critere-3-6) et [3.7](criteres.html#critere-3-7)) évoluent. Un nouveau test (3.6.2) est ajouté qui autorise, dans le cas d’un <q>« média temporel synchronisé pré-enregistré dont l’accès aux informations visuelles importantes ne dépend pas de la temporalité de la vidéo »</q> de proposer une alternative texte au contenu visible dans la vidéo, plutôt qu’une audiodescription (en application de la technique WCAG [G203](https://www.w3.org/WAI/WCAG22/Techniques/general/G203)). Le test 3.7.2 en évalue la pertinence.

#### Exigences modifiées

Dans le RAAM 1.1, il était demandé la présence d’une piste de sous-titres vocalisés. L’exigence de la norme a évolué, ainsi le critère [3.14](criteres.html#critere-3-14) ne réclame plus une telle implémentation, mais attend simplement que si une telle piste de vocalisation des sous-titres est présente, elle puisse être lancée par les utilisateurs.

Dans le critère [3.15](criteres.html#critere-3-15) <q>« La séquence sonore a une durée inférieure ou égale à 3 secondes »</q> n’est plus une condition de conformité, et devient un critère d’applicabilité du critère. Un cas particulier est donc ajouté <q>« Le critère ne s’applique pas lorsque le son déclenché automatiquement a une durée inférieure ou égale à 3 secondes »</q>.

Le critère [3.9](criteres.html#critere-3-9) n’évalue plus la présence d’une audiodescription que pour pour les médias synrchonisés (et le critère [3.10](criteres.html#critere-3-10) la pertinence de l’audiodescription uniquement pour les médias synrchonisés). En effet, les médias seulement vidéo peuvent être accompagnés d’une transcription textuelle ou d’une audiodescription (déjà évaluée sur les critères [3.2](criteres.html#critere-3-2) et [3.3](criteres.html#critere-3-3)), une seule des deux suffit. L’audiodescription n’est requise que pour les médias synchronisés.

#### Conditions supprimées

Le contrôle du son est supprimé des fonctionnalités nécessaires à un lecteur multimédia pour être évalué conforme ([3.16](criteres.html#critere-3-16)). Le contrôle du son dans les WCAG est une obligation restreinte aux sons déclenchés automatiquement. 

### Composants d’interface

#### Nouveaux critères

Le critère [5.3](criteres.html#critere-5-3) fait partie d’une transposition plus générale du critère WCAG [3.2.4 Identification cohérente](https://www.w3.org/Translations/WCAG22-fr/#consistent-identification) dans le RAAM 2. Il vient évaluer la cohérence des composants d’interface répétés dans les ensembles de pages.

Le critère des changements de contexte a été divisé en deux critères ([5.7](criteres.html#critere-5-7) et [5.8](criteres.html#critere-5-8)) pour respecter les conditions de conformité définies dans les WCAG. En effet, les deux types de changements de contexte (au changement de valeur et à la prise de focus) ont toujours été mêlés dans un seul critère et les mêmes conditions de conformité permise. Or, elles sont différentes. 

Le critère [5.12](criteres.html#critere-5-12) évalue la mise à disposition de certaines actions au travers des menus de commandes des technologies d’assistance. Le critère [5.13](criteres.html#critere-5-13) en évalue l’application effective dans l’application.

Enfin, les critères [5.14](criteres.html#critere-5-14) et [5.15](criteres.html#critere-5-15) prennent en charge l’évaluation de la compatibilité avec les technologies d’assistance du point d’insertion et de ses fonctionnalités associées.

#### Exigences modifiées

Le [5.3](criteres.html#critere-5-3)  étend l’obligation de la cohérence des composants d’interface répétés, à l’évaluation de leur intitulé visible (en plus de leur nom accessible), et le [5.3.3](criteres.html#test-11-6-3) évalue la cohérence des éléments graphiques lorsqu’ils sont les seuls à identifier les champs.

### Éléments obligatoires

Dans RAWeb 1.1, aucun critère n’évaluait le titre d’un écran. Suite à la mise à jour de la norme, les critères [6.2](criteres.html#critere-6-2) et [6.3](criteres.html#critere-6-3) les prennent maintenant en compte.

### Structuration de l’information

Le critère des titres a été divisé en deux critères [7.1](criteres.html#critere-7-1) et [7.2](criteres.html#critere-7-2)distincts (pour répondre à l’objectif d’alignement avec les critères de la norme). Les exigences restent les mêmes.

### Présentation de l’information

Le critère [8.3](criteres.html#critere-8-3) complète le critère RAAM [8.4](criteres.html#critere-8-4) sur l’information par la forme, taille et position et les critères d’informations par la couleur. Il transpose les attentes du critère [WCAG 1.3.3 Caractéristiques sensorielles](https://www.w3.org/Translations/WCAG22-fr/#sensory-characteristics) qui n’étaient pas explicitées jusqu’à maintenant, notamment en introduisant la notion d’[instruction pour comprendre ou utiliser le contenu](glossaire.html#instruction-pour-comprendre-ou-utiliser-le-contenu). 

Le critère [8.8](criteres.html#critere-8-8) est ajouté pour évaluer l’application des propriétés d’espacements et le critère [8.9](criteres.html#critere-8-9) pour évaluer l’affichage dans une fenêtre de 320px. Ces critères étaient déjà présents dans la version 3 de la norme mais n’avaient pas été transposés dans le RAAM 1.1 parce qu’ils avaient été jugés difficilement testables.

Le critère [8.11](criteres.html#critere-8-11) transpose le nouveau critère de la norme concernant les préférences utilisateurs de la norme. 

### Formulaires

La thématique a fait l’objet d’une réécriture en profondeur. Toutefois, la très large partie des exigences de RAAM 1.1 sont toujours les mêmes.

#### Nouveaux tests

Le test [9.1.2](criteres.html#test-9-1-2) permet d’étendre les étiquettes visibles aux textes contenus dans les champs qui disparaissent à la saisie, tant que le contexte visible permet de déduire la nature de la saisie attendue, même en l’absence de ce texte.

Le test [9.7.2](criteres.html#test-9-7-2) impose d’évaluer la nécessité ou non d’un intitulé visible pour les regroupements de champ de formulaire.

Le test [9.10.3](criteres.html#test-9-10-3) introduit la notion d’[instruction](glossaire.html#instruction) et permet d’évaluer les textes d’aides qui ne sont ni des informations de champs obligatoires ni des formats de saisie.

Le test [9.11.1](criteres.html#test-9-11-1) évalue la pertinence des messages d’erreur.

#### Exigences modifiées

Le critère [9.14](criteres.html#critere-9-14) étend les obligations des « données personnelles » aux « données contrôlables par l’utilisateur » (une entrée de glossaire vient expliciter cette évolution : [Données contrôlables par l’utilisateur](glossaire.html#donnees-controlables-par-l-utilisateur)).

### Consultation

#### Nouveau critère

Le critère [11.11](criteres.html#critere-11-11) ajoute une obligation d’identification aux CAPTCHA (RAAM 1.1 n’avait d’exigence que pour les CAPTCHA image, mais aucune exigence pour les autres formes de CAPTCHA plus complexes).

Le critère [11.20](criteres.html#critere-11-20) (délai de la double frappe) est ajouté suite à la mise à jour de la norme.

#### Exigences modifiées

Le champ d’application du critère [11.3](criteres.html#critere-11-3) a été restreint aux contenus dont le mouvement ou le clignotement est déclenché automatiquement. La durée inférieure ou égale à 5 secondes n’est plus une condition de conformité, mais entre maintenant dans le champ d’application (un cas particulier est ajouté).

Le critère [11.13](criteres.html#critere-11-13) évolue et ne permet plus de valider une méthode alternative qui reposerait sur une autre caractéristique biologique.

### Information sur les produits et services (anciennement Documentation et fonctionnalités d’accessibilité)

Le critère qui évaluait la conformité de toute documentation est supprimé. Il est remplacé par les critères [12.2](criteres.html#critere-12-2) et [12.3](criteres.html#critere-12-3), qui évaluent la conformité des informations sur les produits et les services, uniquement.

### Outils d’édition

Aucune évolution notable, les exigences restent les mêmes.

La norme introduit un nouveau critère concernant la compatibilité avec les technologie d’assistance, des informations liées à la présentation des textes dans les interfaces d’édition. Cette exigence est introduits dans la thématique des outils d’édition avec le critère [13.6](criteres.html#critere-13-6).

### Services d’assistance

Le critère qui évaluait si le service d’assistance répondait aux besoins des personnes concernées (anciennement 14.2) est supprimé, car le critère de la norme correspondant (12.2.3 <em lang="en">Effective communication</em> dans la version 3) n’existe plus dans la version 4.

### Communication bidirectionnelle en temps réel et conversation totale (anciennement Communication en temps réel)

La thématique a fait l’objet de profonds et nombreux changements dans la version 4 de la norme (exigences réécrites et ajouts de nombreux critères), ce qui se reflète dans la réécriture du RAAM 2. Si vous êtes concernés par cette thématique, nous vous invitons à lire attentivement cette thématique et à consulter le tableau de correspondance.

## Glossaire

### 9 entrées de glossaire insérées pour supporter WCAG 2.2 

- [Boîte de délimitation](glossaire.html#boite-de-delimitation) (WCAG 2.5.8)
- [Cible](glossaire.html#cible) (WCAG 2.5.8)
- [Contenu non textuel fourni par l’utilisateur](glossaire.html#contenu-non-textuel-fourni-par-l-utilisateur) (WCAG 3.3.8)
- [Mécanisme d’aide pour l’authentification](glossaire.html#mecanisme-d-aide-pour-l-authentification) (WCAG 3.3.8)
- [Mouvement de glissement](glossaire.html#mouvement-de-glissement) (WCAG 2.5.7)
- [Processus](glossaire.html#processus) (WCAG 3.3.7)
- [Reconnaissance d’objets](glossaire.html#reconnaissance-d-objets) (WCAG 3.3.8)
- [Saisie d’information redondante](glossaire.html#saisie-d-information-redondante) (WCAG 3.3.7)
- [Test cognitif](glossaire.html#test-cognitif) (WCAG 3.3.8)


### 37 autres entrées ajoutées

- [Action unique](glossaire.html#action-unique)
- [Ambigu pour tout le monde](glossaire.html#ambigu-pour-tout-le-monde)
- [Caractéristiques sensorielles](glossaire.html#caracteristiques-sensorielles)
- [Clavier ou pavé](glossaire.html#clavier-ou-pave)
- [Contenu alternatif](glossaire.html#contenu-alternatif)
- [Contenu cryptique](glossaire.html#contenu-cryptique)
- [Contenu visible](glossaire.html#contenu-visible)
- [Contexte du lien](glossaire.html#contexte-du-lien)
- [Conversation totale](glossaire.html#conversation-totale)
- [Conversion](glossaire.html#conversion)
- [Délai de la double frappe](glossaire.html#delai-de-la-double-frappe)
- [Description accessible](glossaire.html#description-accessible)
- [Document](glossaire.html#document)
- [Données contrôlables par l’utilisateur](glossaire.html#donnees-controlables-par-l-utilisateur)
- [Élément non textuel](glossaire.html#element-non-textuel)
- [Essentiel](glossaire.html#essentiel)
- [Fonctionnalité d’accessibilité documentée](glossaire.html#fonctionnalite-d-accessibilite-documentee)
- [Fréquences vocales](glossaire.html#frequences-vocales)
- [Indication de champ obligatoire ou facultatif](glossaire.html#indication-de-champ-obligatoire-ou-facultatif)
- [Indication du type de données et/ou de format](glossaire.html#indication-du-type-de-donnees-et-ou-de-format)
- [Information de regroupement de champs](glossaire.html#information-de-regroupement-de-champs)
- [Instruction](glossaire.html#instruction)
- [Instruction pour comprendre ou utiliser le contenu](glossaire.html#instruction-pour-comprendre-ou-utiliser-le-contenu)
- [Lien identique](glossaire.html#lien-identique)
- [Menu de commandes des technologies d’assistance](glossaire.html#menu-de-commandes-des-technologies-d-assistance)
- [Mise à jour automatique de contenu](glossaire.html#mise-a-jour-automatique-de-contenu)
- [Nom accessible](glossaire.html#nom-accessible)
- [Nom accessible court et concis](glossaire.html#nom-accessible-court-et-concis)
- [Nom accessible d’un élément graphique](glossaire.html#nom-accessible-d-un-element-graphique)
- [Nom accessible de bouton](glossaire.html#nom-accessible-de-bouton)
- [Noms accessibles et intitulés visibles cohérents](glossaire.html#noms-accessibles-et-intitules-visibles-coherents)
- [Passage de texte constituant un titre](glossaire.html#passage-de-texte-constituant-un-titre)
- [Point d’insertion](glossaire.html#point-d-insertion)
- [Produits et services](glossaire.html#produits-et-services)
- [Redirection](glossaire.html#redirection)
- [Tableau de données ayant un titre visible](glossaire.html#tableau-de-donnees-ayant-un-titre-visible)
- [Version alternative « audio seulement »](glossaire.html#version-alternative-audio-seulement)


### 2 entrées du RAAM 1.1 ont été supprimées

- Fonctionnalités vocales : la définition a été supprimée parce qu’elle a été jugée inutile, l’intitulé du critère a été révisé pour introduire les 3 fonctionnalités vocales que cite la norme.
- Sous-titres de traduction : cette entrée était liée à une notion présente dans la norme EN 301 549 version 3 et qui disparaît dans la version 4.

