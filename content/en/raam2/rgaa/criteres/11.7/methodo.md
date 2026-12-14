###### iOS et Android

1. Repérer dans l’écran les composants interactifs (par exemple, bouton ou lien).
1. Pour chaque composant interactif, vérifier que :
	* soit l’action est déclenchée au moment où le dispositif de pointage est relâché ou relevé : 
		1. effectuer un appui simple dessus et conserver la pression ;
		1. déplacer le doigt en dehors de la zone interactive et constater que l’action associée n’est pas déclenchée.
	* soit l’action est déclenchée au moment où le dispositif de pointage est pressé ou posé puis annulée lorsque le dispositif de pointage est relâché ou relevé ;
	* soit il existe un mécanisme pour abandonner (avant achèvement de l’action) ou annuler (après achèvement) l’exécution de l’action. Par exemple, lors d’une interaction de type glisser-déposer, un relâchement du dispositif de pointage doit permettre d’abandonner l’interaction en cours et une fois la zone de dépôt atteinte, l’utilisateur doit rester en mesure d’annuler son opération de dépôt au moyen d’un dialogue de confirmation (choix de confirmer ou d’annuler le dépôt) ou par le fait de pouvoir replacer l’élément déposé à sa position initiale.
1. Si c’est le cas, **le critère est validé**.