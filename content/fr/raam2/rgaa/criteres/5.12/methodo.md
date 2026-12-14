###### iOS 

1. Repérer dans l’écran les fonctionnalités disponibles qui ne peuvent pas être déclenchées par l’action principale d’un composant d’interface (généralement, le simple tap). Par exemple, depuis une messagerie, un simple tap sur le bouton d’un message (l’action principale du composant) permet de l’ouvrir, le double tap permet d’ajouter aux favoris et un appui long permet d’afficher les réponses. L’activation de ces fonctionnalités ne passe pas par l’action principale du composant.
1. Activer le **lecteur d’écran**. 
	1. Naviguer jusqu’au composant. Si des actions sont correctement déclarées, le lecteur d’écran doit annoncer « Actions disponibles ».
	1. Activer le rotor et vérifier : 
		- la présence des actions directement depuis le rotor, 
		- sinon sélectionner « Actions », puis glisser un doigt vers le haut ou vers le bas pour faire défiler les actions disponibles. 
	1. Vérifier que toutes les actions identifiées sont atteignables.
1. Connecter un **clavier externe** (et [paramétrer la navigation au clavier](methodo-test.html#clavier-externe)).
	1. Naviguer jusqu’au composant.
	1. Activer le raccourci <kbd>Tab</kbd>+<kbd>Z</kbd> et vérifier que la liste des actions disponibles s’affiche.
1. Si c’est le cas, **le critère est validé**.

###### Android

1. Repérer dans l’écran les fonctionnalités disponibles qui ne peuvent pas être déclenchées par l’action principale d’un composant d’interface (généralement, le simple tap). Par exemple, depuis une messagerie, un simple tap sur le bouton d’un message (l’action principale du composant) permet de l’ouvrir, le double tap permet d’ajouter aux favoris et un appui long permet d’afficher les réponses. L’activation de ces fonctionnalités ne passe pas par l’action principale du composant.
1. Activer le **lecteur d’écran** : 
	1. Naviguer jusqu’au composant. Si des actions sont correctement déclarées, le lecteur d’écran doit annoncer « Actions disponibles ». Si une fonctionnalité est associée à un double tap, le lecteur d’écran peut l’annoncer directement depuis le composant (sans avoir à passer par le menu des commandes).
	1. Utiliser le menu des commandes de lecture et sélectionner « Actions ».
	1. Glisser un doigt vers le haut ou vers le bas pour faire défiler les actions disponibles.
	1. Vérifier que toutes les actions identifiées sont atteignables.
1. Connecter un **clavier externe** et [paramétrer la navigation au clavier](methodo-test.html#clavier-externe) (vérifier que « Sélection automatique » est désactivé dans les paramètres de [Switch Access]{lang=en}, sinon l’affichage des actions pourrait ne pas se faire).
	1. Naviguer jusqu’au composant.
	1. Activer <kbd>Entrée</kbd> et vérifier que la liste des actions disponibles s’affiche.
1. Si c’est le cas, **le critère est validé**.