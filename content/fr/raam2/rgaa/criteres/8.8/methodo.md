###### iOS et Android

1. Repérer dans la plateforme la possibilité de modifier toutes ou certaines propriétés d’espacements des textes (interlignage, marge, espacement des lettres et des mots).
1. Sinon, repérer dans l’application, une fonctionnalité permettant de modifier toutes ou certaines propriétés d’espacements des textes (interlignage, marge, espacement des lettres et des mots).
1. Sinon, le critère ne s’applique pas.
1. Si un mécanisme existe : 
	1. [Déterminer quelle est la taille de la police par défaut définie dans l’application](methodo-test.html#evaluer-la-taille-d-un-texte-ou-d-un-composant).
	1. Depuis le mécanisme identifié, faire varier chacune des propriétés disponibles pour : 
		- définir l’interlignage à 1,5 fois la taille de la police ;
		- définir l’espacement entre les paragraphes à 2 fois la taille de la police ;
		- définir l’espacement entre les lettres à 0,12 fois la taille de la police ;
		- définir l’espacement entre les mots à 0,16 fois la taille de la police.
	1. Pour chaque passage de texte, vérifier qu’il reste lisible, à l’exception :
	- des sous-titres directement intégrés à une vidéo ;
	- des images texte.
	1. Vérifier que toutes les fonctionnalités restent utilisables.
1. Si c’est le cas, **le critère est validé**.
