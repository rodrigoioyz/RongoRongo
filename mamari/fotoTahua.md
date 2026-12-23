# R126 · Comparación fotográfica con Tahua

[Plan](planAlas.md) · [Aruku-Kurenga](fotoBr2.md) · [Voz por línea](lineasVuelo.md) · [Calco completo](https://commons.wikimedia.org/wiki/File:Barthel_Ab.png)

La [fotografía del centro de la cara b](https://commons.wikimedia.org/wiki/File:Rongorongo_A-b_Tahua_center.jpg) permite comparar un 600 simple y dos grupos con 065 de líneas sin *rere*. El criterio de Br2 no produjo una regla predictiva. Esta comparación es descriptiva y se conocen ya los recitados.

### Ab1 · 600 tras 091

![Fragmento Ab1 con 600 al centro](Tahua-Ab1.png)

En la línea inferior, la secuencia de dos 741, 091, 600 y el grupo con 001, 009 y 005 permite ubicar el ave en G47 de D1 y G50 de D2. Las dos curvas laterales bajan a los lados del cuerpo, como en [Br2](fotoBr2.md). Se ve la forma general aunque el borde inferior de la tablilla dificulta apreciar las puntas. En Ab1 hay doce segmentos con *manu* y ninguno con *rere*. No se asigna un segmento concreto a esta figura.

### Ab4 · Dos grupos 600.065

![Fragmento Ab4 con dos grupos consecutivos](Tahua-Ab4.png)

En G46 y G47 de ambas matrices se repite 600.065. El contorno que se prolonga a la derecha hacia el elemento vertical contrasta con el arco izquierdo que termina abajo. El contacto dificulta establecer dónde acabaría el apéndice de un ave aislada. Se clasifica la derecha como **unión de extremo no separable** en ambas figuras. No se cuenta como ala elevada. La línea contiene cinco segmentos con *manu* y ninguno con *rere*.

**Consecuencia.** Una prolongación hacia un signo vecino no basta para exigir la palabra. La forma libre de Ab1 tampoco separa las recitaciones con vuelo de las que omiten ese verbo. No se ha demostrado que 065 deforme un ala de manera intencional.

## Procedencia y reproducción

Fotografías del Museo del Trocadero, publicadas en Chauvet (1935), vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rongorongo_A-b_Tahua_center.jpg). Los dos recortes del proyecto se comparten bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). En la [imagen de 3151 × 1231](https://upload.wikimedia.org/wikipedia/commons/c/ca/Rongorongo_A-b_Tahua_center.jpg) se toma (2310, 1000), 665 × 185, sin giro para Ab1. Para Ab4 se toma (1160, 540), 430 × 205, con giro de 180°. Coordenadas desde cero. No se ha cambiado el contraste ni reconstruido trazos. El [extractor de PowerShell](extraerTahua.ps1) comprueba el archivo y reproduce las dos ventanas.

```powershell
.\mamari\extraerTahua.ps1 -Foto .\Rongorongo_A-b_Tahua_center.jpg
```
