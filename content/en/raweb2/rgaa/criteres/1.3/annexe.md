---
EN301549-V4: 9.1.1.1
WCAG: 1.1.1
Techniques:
  - ARIA6
  - ARIA9
  - ARIA10
  - F30
  - G94
  - G95
  - G196
ACT: 2
---

#### Cas particuliers

Le critère ne s’applique pas lorsque l’image est utilisée comme [CAPTCHA](#captcha) ou comme [image-test](#image-test), c’est-à-dire qu’il n’est pas possible de donner un nom accessible pertinent sans détruire l’objet du CAPTCHA ou du test.

**Note :** le cas des CAPTCHA et des images-test est traité de manière spécifique par le {% crit 1.4 %}.

#### Notes techniques

Lorsque l’image est le seul contenu d’un lien, son nom accessible constitue celui du lien. Dans ce cas, le nom accessible de l’image est à évaluer dans la thématique « Liens ».

Lorsqu’un bouton, inséré avec l’élément `<button>`, ne contient qu’une image (élément `<img>`, `<object>`, `<embed>`, `<canvas>` ou `<svg>`), le nom accessible de l’image constitue le nom accessible du bouton. Deux cas peuvent se présenter :

- Le bouton est contrôlé par son type, par exemple, le type `submit` ou `reset`, et fait partie d’un formulaire. Dans ce cas, le nom accessible de l’image est à évaluer dans la thématique « Formulaires » ;
- Le bouton est contrôlé par un dispositif JavaScript. Dans ce cas, le nom accessible de l’image est à évaluer dans la thématique « Composants d’interface ».

Lorsque l’image participe au nom accessible d’un champ de formulaire, l’image est à évaluer dans la thématique « Formulaires ».

Lorsque l’image participe au nom accessible de tout autre composant d’interface champ de formulaire, l’image est à évaluer dans la thématique « Composants d’interface ».