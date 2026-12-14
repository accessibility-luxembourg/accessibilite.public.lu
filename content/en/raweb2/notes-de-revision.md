---
title: Notes de révision du RAWeb 1.1 vers RAWeb 2
---

Le [RAWeb 2](../raweb2/) est le référentiel d’accessibilité luxembourgeois qui couvre l’ensemble des exigences de la norme européenne [EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) en vigueur dans toute l’Europe en 2027.

Il s’agit d’une mise à jour du [RAWeb&nbsp;1.1](../raweb1.1/), lui-même dérivé du [RAWeb&nbsp;1](../raweb1/) et du [RGAA 4.1.2](https://accessibilite.numerique.gouv.fr/) publié par la DINUM en France.

Le RAWeb&nbsp;1.1 dispose de ses propres [notes de révision](../raweb1.1/notes-revision.html).

## Contexte et principes de la mise à jour

Cette mise à jour a été réalisée en suivant 3 objectifs principaux. 

### Intégrer EN 301 549 V4

Le premier objectif a été l’intégration de la nouvelle version de la norme européenne (V4). À ce titre, on peut citer les faits marquants de cette mise à jour : 

- La thématique « Communication bidirectionnelle en temps réel et conversation totale » (anciennement Communication en temps réel) a été très largement modifiée dans la version 4, la thématique correspondance du RAWeb l’a donc été tout autant. 
- La thématique sur les outils d’édition n’a pas évolué, les attendus sont identiques.
- La thématique sur la documentation s’est retrouvée restreinte, dans la norme pour certains critères, aux produits et services. 
- L’intégration de 6 nouveaux critères WCAG 2.2.

### S’aligner plus directement avec la norme

Le second objectif était de **permettre une lecture plus directe de la norme et des WCAG depuis les critères du référentiel**. Un travail important de refonte a donc été entrepris pour séparer les exigences au sein d’un même critère qui étaient liées à des critères différents de la norme. Par exemple, le critère des titres (9.1 dans le RAWEB 1.1) s’évalue maintenant au travers de deux critères du RAWEB 2 (9.1 et 9.2). Les attendus ne sont pas différents dans la très grande majorité des cas (par exemple, aucune différence sur l’état de conformité pour un même site évalué avec les deux critères).

Pour éviter que cette atomisation ne fasse perdre l’intérêt du référentiel, des choix ont été faits de ne pas éclater outre mesure les critères et en de rares cas, certains rapprochements avec des critères de la norme peuvent ne pas être exacts.

### Faire évoluer l’existant

Enfin, comme à chaque mise à jour, les retours des utilisateurices du référentiel ont été traités et pris en compte le cas échéant. 

De plus, le travail de réécriture a mis à jour un certain nombre d’incohérences ou de manquements dans le RAWeb. Ainsi, le critère 7.4 en RAWEB 1.1 des changements de contexte est transformé en 2 critères distincts (7.7 et 7.8) parce qu’il était lié à 2 critères de succès WCAG différents (<em lang="en">On input</em> et <em lang="en">On focus</em>). Cette réécriture a montré que le critère RAWEB 1.1 n’était pas une transposition fidèle. En effet, pour toutes les situations de changement de contexte (focus ou changement de paramètre), RAWEB 1.1 autorisait comme solution l’avertissement préalable de l’utilisateur. Or, cette condition de conformité n’est associée qu’aux changements de contexte initiés par un changement de paramètre.

Le reste de la note de révision revient sur les changements majeurs. Tous les changements ne seront pas discutés ou pas en détail, pour éviter de rendre cette note de révision inutilisable. Les tableaux de correspondances vous permettent de mieux appréhender l’évolution du référentiel en saisissant précisément ce qu’est devenu un critère RAWEB 1.1 dans le RAWEB 2.

## Vue globale de la mise à jour

La mise à jour RAWEB 2 peut se résumer rapidement en quelques chiffres : 

- 31 nouveaux critères
- 21 nouveaux tests
- 8 critères supprimés
- 12 tests supprimés
- 36 nouvelles entrées de glossaire
- 6 entrées de glossaire supprimées

En termes de fonctionnalités, le référentiel évolue également. On peut noter : 

- Depuis le glossaire, chaque entrée de glossaire dispose dorénavant de la liste des critères et entrées de glossaire dans lesquels elle est citée. Cette liste est positionnée à la fin de la définition.
- Pour illustrer l’alignement désiré avec la norme, il est possible d’afficher le référentiel par critères de la norme (Page [Critères / norme EN 301 549](criteres-en.html)).
- [Deux tableaux de correspondances](mapping.html) : 
	- Un tableau RAWEB 1.1/RAWEB 2 qui offre une vue détaillée du devenir de chacun des tests et critères du RAWEB 1.1 dans le RAWEB 2.
	- Un tableau RAWEB 2 / WCAG 2.2 / EN 301 549 V4 qui offre une liste de correspondances précise entre les différents documents normatifs.
- Les [règles ACT](https://www.w3.org/WAI/standards-guidelines/act/rules/) qui ont été approuvées sont référencées dans les correspondances des critères concernés. 

## Critères et tests 

### Évolutions transverses : nom et description accessible

L’ensemble du référentiel a été réécrit pour s’aligner avec les appellations normées dans les WCAG 2.2 : 
- nom accessible : ce nom a remplacé notamment les occurrences de « intitulé », « étiquette ou encore « alternative textuelle. Le glossaire a été enrichi pour documenter au mieux ces éléments (voir notamment [Nom accessible](glossaire.html#nom-accessible) et les définitions spécifiques pour les images, liens, champs de formulaires, etc., qui décrivent l’algorithme de calcul du nom accessible).
- description accessible : bien que déjà présente dans le RAWEB 1.1, cette notion est mieux formalisée ici (voir notamment [Description accessible](glossaire.html#description-accessible) qui décrit l’algorithme de calcul de la description accessible). 

### Introduction d’un principe général sur les alternatives

Les critères, tests ou conditions liés aux alternatives ont été supprimés. Par exemple : 

- Le critère 7.2 du RAWEB 1.1 <q>« Pour chaque script ayant une alternative, cette alternative est-elle pertinente ? »</q>
- Dans le critère 7.1 du RAWEB 1.1 <q>« Chaque script est-il, si nécessaire, compatible avec les technologies d’assistance ? »</q> la condition <q>« Une alternative accessible permet d’accéder aux mêmes fonctionnalités. »</q> a été supprimée.
- Dans le test 1.2.5, la condition <q>« Un mécanisme permet à l’utilisateur de remplacer l’élément `<canvas>` par un contenu alternatif. »</q> a été supprimée.

Pour mémoire, ils sont rappelés dans les méthodologies des tests qui y faisaient déjà appel dans le RAWeb1.1.

Cette suppression des critères permet d’alléger la lecture et de pallier un manque plus global : en effet, le principe d’un contenu alternatif ou d’une version alternative conforme n’est pas spécifique à un critère en particulier, mais est un principe général de la conformité. 

Les principes généraux de l’alternative sont décrits dans la méthodologie : 

- [Alternative à une partie du contenu (contenu alternatif)](methodologie.html/#alternative-a-une-partie-du-contenu-contenu-alternatif)
- [Version de remplacement conforme](methodologie.html/#version-de-remplacement-conforme)

### 6 nouveaux critères issus des critères de succès WCAG 2.2

- [10.8](criteres.html#critere-10-8) (WCAG 2.4.11) Chaque composant d’interface recevant le focus du clavier est-il au moins partiellement visible ?
- [10.12](criteres.html#critere-10-12) (WCAG 2.5.8) Chaque cible a-t-elle une taille suffisante pour tout dispositif de pointage (hors cas particuliers) ?
- [11.22](criteres.html#critere-11-22) (WCAG 3.3.7) Chaque saisie d’information redondante, dans un même processus, est-elle facilitée (hors cas particuliers) ?
- [12.5](criteres.html#critere-12-5) (WCAG 3.2.6) Dans chaque ensemble de pages, les mécanismes d’aide se présentent-ils toujours dans le même ordre relatif dans le code source (hors cas particuliers) ?
- [13.6](criteres.html#critere-13-6) (WCAG 2.5.7) Dans chaque page web, les fonctionnalités utilisables ou disponibles au moyen d’un mouvement de glissement peuvent-elles être également disponibles au moyen d’un geste simple (hors cas particuliers) ?
- [13.14](criteres.html#critere-13-14) (WCAG 3.3.8) Pour chaque étape d’un processus d’authentification, aucun test cognitif n’est requis, à moins que le test réponde à l’une des exigences suivantes. Cette règle est-elle respectée ?

## Principales évolutions des critères par thématiques

### Images

De manière générale, la rédaction des critères a été allégée pour faire porter le détail du calcul du nom accessible par l’entrée de glossaire correspondante, ceci afin d’éviter les nombreuses répétitions et les problèmes liés aux conditions des critères. Les méthodologies citent toujours les attributs en jeu dans le calcul du nom accessible pour chaque type d’image.

Des notes techniques sur le [critère 1.3](criteres.html#critere-1-3) ont été ajoutées pour mieux expliciter la méthodologie d’audit, en particulier sur les liens lorsqu’ils sont intégrés dans des éléments interactifs. 

#### Nouveaux tests

Le RAWEB 2 généralise l’évaluation de la description accessible des images lorsqu’elle est présente, en plus du nom accessible. Les tests [1.3.9](criteres.html#test-1-3-9) et [1.4.7](criteres.html#test-1-4-7) sont ainsi ajoutés.

Le test [1.7.7](criteres.html#test-1-7-7) est ajouté pour prendre en compte les images textes insérées en images de fond.

#### Exigences déplacées

L’évaluation du nom accessible des boutons images se fait maintenant dans les critères dédiés de la thématique « Formulaires » aux critères [11.13](criteres.html#critere-11-13) et [11.14](criteres.html#critere-11-14).

L’évaluation des alternatives aux CAPTCHA est déplacée au critère [13.12](criteres.html#critere-13-12). Le critère est réécrit pour être retranscrit plus fidèlement l’exigence dans les WCAG : une alternative est nécessaire, que le CAPTCHA soit graphique ou sonore.

#### Tests supprimés

Les tests de restitution par les technologies d’assistance pour les noms accessible des éléments images ont été supprimés, car leur support est jugé aujourd’hui suffisant sur l’environnement de tests.

#### Conditions supprimées

L’implémentation d’une description détaillée grâce à l’attribut `aria-describedby` n’est plus jugée suffisante : elle a été supprimée des conditions de mises en œuvre d’une description détaillée pour tous les types d’images, mais sa restitution par les technologies d’assistance est toujours à évaluer si l’attribut est défini.

### Cadres

Aucune modification des exigences.

Une note technique est ajoutée au critère [2.1](criteres.html#critere-2-1) pour expliciter le fait que `aria-labelledby` et `aria-label` ne sont pas considérés dans le RAWEB 2 comme des méthodes conformes de nommage.

### Couleurs

Le critère de l’information par la couleur a été divisé en deux critères [3.1](criteres.html#critere-3-1) et [3.2](criteres.html#critere-3-2) distincts (pour répondre à l’objectif d’alignement avec les critères de la norme). Les exigences restent les mêmes.

Le critère qui évalue les liens en environnement de texte, dans la thématique « Présentation » du RAWEB 1.1, intègre le critère 3.1 en tant que test. L’exigence reste la même.

Le critère qui évalue la synchronisation des couleurs de fond et de police, dans la thématique « Présentation » du RAWEB 1.1, devient le critère 3.5 dans la thématique « Couleurs ». L’exigence reste la même.

#### Nouveau test 

Le test [3.4.3](criteres.html#test-3-4-3) est ajouté pour prendre en charge explicitement l’évaluation du rapport de contraste de l’indicateur de focus sur le critère des contrastes non textuels.

### Multimédia

#### Nouveau critère 

Le critère [4.8](criteres.html#critere-4-8) est ajouté pour évaluer la synchronisation de l’audiodescription.

#### Nouveau test 

Les critères évaluant la présence d’une audiodescription ([4.6](criteres.html#critere-4-6) et [4.7](criteres.html#critere-4-7)) évoluent. Un nouveau test (4.6.2) est ajouté qui autorise, dans le cas d’un <q>« média temporel synchronisé pré-enregistré dont l’accès aux informations visuelles importantes ne dépend pas de la temporalité de la vidéo »</q> de proposer une alternative texte au contenu visible dans la vidéo, plutôt qu’une audiodescription (en application de la technique WCAG [G203](https://www.w3.org/WAI/WCAG22/Techniques/general/G203)). Le test 4.7.2 en évalue la pertinence.

#### Exigences modifiées

Dans le RAWEB 1.1, il était demandé la présence d’une piste de sous-titres vocalisés. L’exigence de la norme a évolué, ainsi le critère [4.14](criteres.html#critere-4-14) ne réclame plus une telle implémentation, mais attend simplement que si une telle piste de vocalisation des sous-titres est présente, elle puisse être lancée par les utilisateurs.

Dans le critère [4.15](criteres.html#critere-4-15) <q>« La séquence sonore a une durée inférieure ou égale à 3 secondes »</q> n’est plus une condition de conformité, et devient un critère d’applicabilité du critère. Un cas particulier est donc ajouté <q>« Le critère ne s’applique pas lorsque le son déclenché automatiquement a une durée inférieure ou égale à 3 secondes »</q>.

#### Exigences déplacées 

Les critères relatifs à l’évaluation des lecteurs (contrôle au clavier et à la souris, compatibilité avec les technologies d’assistance) ont été supprimés de la thématique « Multimédia ». Ils entrent dans la catégorie « Composants d’interfaces », ils seront à évaluer dans cette thématique.

#### Tests supprimées

Les tests évaluant la présence obligatoire (et la pertinence) d’une audiodescription pour les médias seulement vidéo ont été supprimés (4.5.1 et 4.6.1 dans le RAWeb 1.1). En effet, les médias seulement vidéo peuvent être accompagnés d’une transcription textuelle ou d’une audiodescription (déjà évaluée sur les critères [4.2](criteres.html#critere-4-2) et [4.3](criteres.html#critere-4-3)), une seule des deux suffit. L’audiodescription n’est requise que pour les médias synchronisés.

#### Conditions supprimées

Le contrôle du son est supprimé des fonctionnalités nécessaires à un lecteur multimédia pour être évalué conforme ([4.16](criteres.html#critere-4-16)). Le contrôle du son dans les WCAG est une obligation restreinte aux sons déclenchés automatiquement. 

#### Suppression des médias non temporel

La notion de média non temporel a été supprimée du RAWeb et la thématique « Script » a été renommée « Composants d’interface » pour pouvoir recevoir tout élément interactif, quelle que soit sa nature.

La notion a été jugée obsolète et ne trouve pas de vraie correspondance ni dans la norme européenne ni dans les WCAG.

L’ensemble des critères et tests leur correspondant ont été supprimés.

### Tableaux 

L’ensemble des propriétés de nommage du calcul du nom accessible est maintenant autorisé pour le nommage des tableaux. 

Néanmoins, l’algorithme étant implémenté différemment sur l’environnement de test, le test [5.4.2](criteres.html#test-5-4-2) est ajouté pour cadrer les implémentations concurrentes sur un élément tableau. 

#### Exigences modifiées

Dans l’évaluation de la pertinence du nom accessible des tableaux de données ([5.4.1](criteres.html#test-5-4-1)), il est maintenant demandé de vérifier que si un titre visible est présent, alors les deux doivent contenir la même information. 

Une note technique est ajoutée au critère [5.6](criteres.html#critere-5-6) pour préciser que l’absence d’attribut `scope` ne vaut que pour les en-têtes sur la première colonne ou ligne, mais, dès lors qu’elles sont positionnées sur d’autres (par exemple, troisième colonne), l’attribut `scope` est indispensable.

### Liens

#### Nouveau critère

Le critère [6.4](criteres.html#critere-6-4) fait partie d’une transposition plus générale du critère WCAG [3.2.4 Identification cohérente](https://www.w3.org/Translations/WCAG22-fr/#consistent-identification) dans le RAWEB 2 (un critère est également créé dans la thématique « Composants d’interface »).

Dans RAWEB 1.1, les exigences de ce critère WCAG n’existaient qu’au travers d’un critère de la thématique « Formulaires », or tous les composants d’interfaces sont concernés. 

Le critère vient donc évaluer la cohérence des liens répétés dans les ensembles de pages. Une note technique explicite l’attendu pour l’évaluation. 

#### Nouveau test

Si une description détaillée est présente sur un lien, le test [6.2.6](criteres.html#test-6-2-6) permet d’en évaluer la pertinence.

### Composants d’interface (anciennement Scripts)

Le critère [7.1](criteres.html#critere-7-1) a été revu afin de mieux détailler les éléments à évaluer. Les exigences restent les mêmes.

#### Nouveaux critères

Le critère [7.3](criteres.html#critere-7-3) fait partie d’une transposition plus générale du critère WCAG [3.2.4 Identification cohérente](https://www.w3.org/Translations/WCAG22-fr/#consistent-identification) dans le RAWEB 2 (un critère est également créé dans la thématique « Liens »). Il vient évaluer la cohérence des composants d’interface répétés dans les ensembles de pages.

Les critères [7.9](criteres.html#critere-7-9) et [7.10](criteres.html#critere-7-10) encadrent l’information véhiculée par les contrôles à bascule.

Le critère des changements de contexte a été divisé en deux critères ([7.7](criteres.html#critere-7-7) et [7.8](criteres.html#critere-7-8)) pour respecter les conditions de conformité définies dans les WCAG. En effet, les deux types de changements de contexte (au changement de valeur et à la prise de focus) ont toujours été mêlés dans un seul critère et les mêmes conditions de conformité permise. Or, elles sont différentes. 

De plus, le critère d’ouverture des nouvelles fenêtres, dans la thématique « Consultation » du RAWEB 1.1, est intégré au critère [7.7](criteres.html#critere-7-7).

#### Nouveaux tests

Si une description détaillée est présente sur un composant d’interface, le test [7.1.5](criteres.html#test-7-1-5) permet d’en évaluer la pertinence.

Le test [7.1.7](criteres.html#test-7-1-7) permet d’invalider les composants d’interface atteignable au clavier qui possède l’attribut `aria-hidden="true"`.

#### Exigences déplacées 

Le critère qui évaluait les contenus additionnels apparaissant via les styles CSS uniquement, dans la thématique « Présentation » du RAWEB 1.1, intègre le critère [7.4](criteres.html#critere-7-4).

Le critère qui évaluait les contenus additionnels apparaissant au survol, à la prise de focus ou à l’activation d’un composant d’interface, dans la thématique « Présentation » du RAWEB 1.1, intègre le critère [7.4](criteres.html#critere-7-4) en tant que test.

Le critère qui évalue le contrôle des contenus additionnels, dans la thématique « Présentation » du RAWEB 1.1, devient le critère [7.5](criteres.html#critere-7-5).

### Éléments obligatoires

#### Exigences déplacées 

Le critère d’évaluation de l’usage approprié des balises est déplacé au critère [9.6](criteres.html#critere-9-6) dans la thématique « Structuration ».

#### Critères supprimés

Le critère d’évaluation de la validité du code source et celui d’évaluation de l’écriture du type de document ont été supprimés conformément à la mise à jour de la norme qui considère le critère lié [9.4.1.1 Analyse syntaxique](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf#page=68) comme nul et à WCAG 2.2 qui déclare le [critère 4.1.1](https://www.w3.org/Translations/WCAG22-fr/#parsing) obsolète. 

### Structuration de l’information

Le critère des titres a été divisé en deux critères [9.1](criteres.html#critere-9-1) et [9.2](criteres.html#critere-9-2)distincts (pour répondre à l’objectif d’alignement avec les critères de la norme). Les exigences restent les mêmes.

### Présentation de l’information

Le critère [10.2](criteres.html#critere-10-2) a été reformulé pour une meilleure compréhension de l’attendu. Dans le RAWEB 1.1 on parlait de <q>« compréhensibles lorsque les feuilles de styles sont désactivées »</q>, dorénavant on demande de vérifier que <q>« l’ordre de restitution par les technologies d’assistance est cohérent »</q>. 

#### Nouveaux critères

Le critère [10.6](criteres.html#critere-10-6) complète le critère RAWeb [10.5](criteres.html#critere-10-5) sur l’information par la forme, taille et position et les critères d’informations par la couleur. Il transpose les attentes du critère [WCAG 1.3.3 Caractéristiques sensorielles](https://www.w3.org/Translations/WCAG22-fr/#sensory-characteristics) qui n’étaient pas explicitées jusqu’à maintenant, notamment en introduisant la notion d’[instruction pour comprendre ou utiliser le contenu](glossaire.html#instruction-pour-comprendre-ou-utiliser-le-contenu). 

Le critère [10.13](criteres.html#critere-10-13) transpose le critère des préférences utilisateurs de la norme. 

#### Exigences déplacées 

Le [10.4](criteres.html#critere-10-4) a été réécrit et ne concerne plus que l’évaluation des contenus cachés en demandant de vérifier s’ils ont ou non vocation à être ignorés. La condition 2 qui demandait de vérifier si le contenu était rendu visible sur l’action d’un composant précédent, a été supprimée. Cette exigence étant déjà couverte dans d’autres tests ([10.2.1](criteres.html#test-10-2-1) et [12.7.2](criteres.html#test-12-7-2))

#### Critère supprimé

Le critère sur la pertinence de l’information par la forme, taille ou position a été supprimé. Il a été jugé qu’il complexifiait inutilement l’évaluation. Les exigences sont couvertes par ailleurs dans le référentiel.

### Formulaires

La thématique a fait l’objet d’une réécriture en profondeur. Toutefois, la très large partie des exigences de RAWEB 1.1 sont toujours les mêmes.

De manière générale, comme pour les images, la rédaction des critères a été allégée pour faire porter le détail du calcul du nom accessible par l’entrée de glossaire correspondante, ceci afin d’éviter les nombreuses répétitions et les problèmes liés aux conditions des critères. Les méthodologies citent toujours les attributs en jeu dans le calcul du nom accessible pour chaque type d’élément.

Les labels implicites sont maintenant une implémentation conforme pour les noms accessibles des champs de formulaire ([11.1](criteres.html#critere-11-1)). 

#### Nouveaux tests

Le test [11.1.2](criteres.html#test-11-1-2) vient restreindre l’usage de l’attribut `title` en tant qu’intitulé visible aux contextes visibles permettant de déduire la nature de la saisie attendue.

Le test [11.6.1](criteres.html#test-11-6-1) étend l’obligation de la cohérence des champs de formulaires répétés, à l’évaluation de leur intitulé visible (en plus de leur nom accessible), et le [11.6.3](criteres.html#test-11-6-3) évalue la cohérence des éléments graphiques lorsqu’ils sont les seuls à identifier les champs.

Le test [11.8.2](criteres.html#test-11-8-2) impose d’évaluer la nécessité ou non d’un intitulé visible pour les regroupements de champ de formulaire.

Le test [11.16.3](criteres.html#test-11-16-3) introduit la notion d’[instruction](glossaire.html#instruction) et permet d’évaluer les textes d’aides qui ne sont ni des informations de champs obligatoires ni des formats de saisie.

Le test [11.17.1](criteres.html#test-11-17-1) évalue la pertinence des messages d’erreur, et le test [11.17.3](criteres.html#test-11-17-3) évalue la cohérence de la valeur de l’attribut `aria-invalid`.

#### Exigences modifiées

Le critère [11.20](criteres.html#critere-11-20) étend les obligations des « données personnelles » aux « données contrôlables par l’utilisateur » (une entrée de glossaire vient expliciter cette évolution : [Données contrôlables par l’utilisateur](glossaire.html#donnees-controlables-par-l-utilisateur)).

#### Tests supprimés

Les tests relatifs à la présence des attributs `aria-required="true"`, `required` ou `aria-invalid="true"` ont été supprimés. En effet, qu’ils soient présents ou non, la nécessité d’une information visible demeure nécessaire. 

### Navigation

Le critère [12.1](criteres.html#critere-12-1) a été enrichi pour permettre plus de combinaisons de systèmes de navigation qu’il ne l’autorisait avant.

#### Nouveaux tests

Le test [12.4.5](criteres.html#test-12-4-5) complète l’évaluation de la cohérence de présentation des mécanismes de navigation, en demandant d’évaluer tous les mécanismes qui ne sont pas la navigation principale ou le plan du site. Une entrée de glossaire vient expliciter la notion de [mécanisme de navigation répété](glossaire.html#mecanisme-de-navigation-repete).

Le test [12.4.6](criteres.html#test-12-4-6) finalise la transposition du critère [WCAG 3.2.3 Navigation cohérente](https://www.w3.org/Translations/WCAG22-fr/#consistent-navigation) en évaluant la cohérence de l’ordre des liens eux-mêmes à l’intérieur des mécanismes de navigation. 

### Consultation

#### Nouveau critère

Le critère [13.11](criteres.html#critere-13-11) ajoute une obligation d’identification aux CAPTCHA (RAWEB 1.1 n’avait d’exigence que pour les CAPTCHA image, mais aucune exigence pour les autres formes de CAPTCHA plus complexes).

Les critères [13.9](criteres.html#critere-13-9) (actions simultanées), [13.19](criteres.html#critere-13-19) (répétition de touches) et [13.20](criteres.html#critere-13-20) (délai de la double frappe) sont ajoutés suite à la mise à jour de la norme.

#### Exigences modifiées

Le champ d’application du critère [13.3](criteres.html#critere-13-3) a été restreint aux contenus dont le mouvement ou le clignotement est déclenché automatiquement. La durée inférieure ou égale à 5 secondes n’est plus une condition de conformité, mais entre maintenant dans le champ d’application (un cas particulier est ajouté).

Le critère [13.13](criteres.html#critere-13-13) évolue et ne permet plus de valider une méthode alternative qui reposerait sur une autre caractéristique biologique.

### Information sur les produits et services (anciennement Documentation et fonctionnalités d’accessibilité)

Le critère qui évaluait la conformité de toute documentation est supprimé. Il est remplacé par les critères [14.2](criteres.html#critere-14-2) et [14.3](criteres.html#critere-14-3), qui évaluent la conformité des informations sur les produits et les services, uniquement.

### Outils d’édition

Aucune évolution notable, les exigences restent les mêmes.

### Services d’assistance

Le critère qui évaluait si le service d’assistance répondait aux besoins des personnes concernées (anciennement 16.2) est supprimé, car le critère de la norme correspondant (12.2.3 <em lang="en">Effective communication</em> dans la version 3) n’existe plus dans la version 4.

### Communication bidirectionnelle en temps réel et conversation totale (anciennement Communication en temps réel)

La thématique a fait l’objet de profonds et nombreux changements dans la version 4 de la norme (exigences réécrites et ajouts de nombreux critères), ce qui se reflète dans la réécriture du RAWEB 2. Si vous êtes concernés par cette thématique, nous vous invitons à lire attentivement cette thématique et à consulter le tableau de correspondance.

## Glossaire

### 10 entrées de glossaire insérées pour supporter WCAG 2.2 

- [Boîte de délimitation](glossaire.html#boite-de-delimitation) (WCAG 2.5.8)
- [Cible](glossaire.html#cible) (WCAG 2.5.8)
- [Contenu non textuel fourni par l’utilisateur](glossaire.html#contenu-non-textuel-fourni-par-l-utilisateur) (WCAG 3.3.8)
- [Mécanisme d’aide](glossaire.html#mecanisme-d-aide) (WCAG 3.2.6)
- [Mécanisme d’aide pour l’authentification](glossaire.html#mecanisme-d-aide-pour-l-authentification) (WCAG 3.3.8)
- [Mouvement de glissement](glossaire.html#mouvement-de-glissement) (WCAG 2.5.7)
- [Processus](glossaire.html#processus) (WCAG 3.3.7)
- [Reconnaissance d’objets](glossaire.html#reconnaissance-d-objets) (WCAG 3.3.8)
- [Saisie d’information redondante](glossaire.html#saisie-d-information-redondante) (WCAG 3.3.7)
- [Test cognitif](glossaire.html#test-cognitif) (WCAG 3.3.8)

### 26 autres entrées ajoutées

- [Action unique](glossaire.html#action-unique)
- [Caractéristiques sensorielles](glossaire.html#caracteristiques-sensorielles)
- [Clavier ou pavé](glossaire.html#clavier-ou-pave)
- [Contrôle à bascule](glossaire.html#controle-a-bascule)
- [Conversation totale](glossaire.html#conversation-totale)
- [Conversion](glossaire.html#conversion)
- [Délai de la double frappe](glossaire.html#delai-de-la-double-frappe)
- [Description accessible](glossaire.html#description-accessible)
- [Données contrôlables par l’utilisateur](glossaire.html#donnees-controlables-par-l-utilisateur)
- [Élément non textuel](glossaire.html#element-non-textuel)
- [Essentiel](glossaire.html#essentiel)
- [Fonctionnalité d’accessibilité documentée](glossaire.html#fonctionnalite-d-accessibilite-documentee)
- [Fonctionnalité de répétition de touches](glossaire.html#fonctionnalite-de-repetition-de-touches)
- [Fréquences vocales](glossaire.html#frequences-vocales)
- [Instruction](glossaire.html#instruction)
- [Instruction pour comprendre ou utiliser le contenu](glossaire.html#instruction-pour-comprendre-ou-utiliser-le-contenu)
- [Mécanisme de navigation répété](glossaire.html#mecanisme-de-navigation-repete)
- [Mise à jour automatique de contenu](glossaire.html#mise-a-jour-automatique-de-contenu)
- [Nom accessible](glossaire.html#nom-accessible)
- [Nom accessible de bouton](glossaire.html#nom-accessible-de-bouton)
- [Passage de texte constituant un titre](glossaire.html#passage-de-texte-constituant-un-titre)
- [Piège au clavier](glossaire.html#piege-au-clavier)
- [Produits et services](glossaire.html#produits-et-services)
- [Tableau de données ayant un titre visible](glossaire.html#tableau-de-donnees-ayant-un-titre-visible)
- [Termes techniques](glossaire.html#termes-techniques)
- [Zone de contenu répétée](glossaire.html#zone-de-contenu-repetee)

### 6 entrées du RAWEB 1.1 ont été supprimées

- Environnement maîtrisé : la définition est fusionnée avec le contenu de la page [Environnement de test](environnement.html)
- Fonctionnalités vocales : la définition a été supprimée parce qu’elle a été jugée inutile, l’intitulé du critère a été révisé pour introduire les 3 fonctionnalités vocales que cite la norme.
- Média non temporel : la notion a été supprimée du RAWeb.
- Règles d’écriture : cette entrée de glossaire était liée au critères 8.2 sur la validité du code, qui a été lui-même supprimé.
- Sous-titres de traduction : cette entrée était liée à une notion présente dans la norme EN 301 549 version 3 et qui disparaît dans la version 4.
- Type de document : cette entrée de glossaire était liée aux critères 8.1 sur la présence d’un type de document, qui a été lui-même supprimé.
