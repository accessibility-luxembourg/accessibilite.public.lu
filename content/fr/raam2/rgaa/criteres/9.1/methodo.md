###### iOS et Android

1. Repérer dans l’écran les champs de formulaire (champ de saisie, bouton radio, case à cocher).
1. Pour chaque champ de formulaire, vérifier que le champ de formulaire :
	- est accompagné d’un passage de texte visible accolé au champ qui lui fournit un intitulé visible ;
	- ou est accompagné d’un passage de texte accolé au champ qui devient visible à la prise de focus, permettant de comprendre la nature de la saisie attendue ;
	- ou est accompagné d’un bouton adjacent qui lui fournit un intitulé visible ;
	- ou est accompagné d’un bouton adjacent pourvu d’un élément graphique visible permet de comprendre la nature de la saisie attendue ;
	- ou est accompagné d’un texte visible directement dans le champ.
1. Pour chaque champ de formulaire dont l’intitulé visible est fourni par un texte visible dans le champ, vérifier que le contexte visible permet de déduire la nature de la saisie. Par exemple :
	- un groupe de champ de numéro de téléphone avec un champ pour l’indicatif et un champ pour le numéro de téléphone. Les deux champs sont accolés, et un texte visible au-dessus décrit la saisie « Numéro de téléphone ». Les champs n’ont pas de textes visibles accolés en plus, mais le contexte visuel permet de déduire la fonction de chacun de ces deux champs.
	- dans un éditeur de texte riche, les listes de sélection de polices ou de tailles sont intégrées dans un contexte visible reconnaissable qui permet de comprendre la fonction des listes de sélection.
1. Si c’est le cas, **le critère est validé**.


