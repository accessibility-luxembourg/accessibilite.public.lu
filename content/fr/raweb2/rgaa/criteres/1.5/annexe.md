---
EN301549-V4: 9.1.1.1
WCAG: 1.1.1
Techniques:
  - ARIA15
  - G92
  - G74
  - G73
---

#### Notes techniques

Dans le cas du SVG, le manque de support de l’élément `<desc>` ne permet pas son utilisation pour l’implémentation d’une description détaillée.

La description détaillée adjacente peut être implémentée via un élément `<figcaption>`, dans ce cas le {% crit 1.8 %} doit être vérifié.
