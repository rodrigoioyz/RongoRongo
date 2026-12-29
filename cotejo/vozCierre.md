# B461 · ¿Vuelve *maitaki* después de *piripiri*?

29 de diciembre de 2026 · [Plan](planCierre.md) · [Búsqueda](vozCierre.js) · [Concordancia con el antes y el después](vozCierre.json)

**Solo una de las tres apariciones de *piripiri* lleva a *maitaki* pasando por un segmento con *henua*.** Es la misma que originó la pregunta. Las otras dos permiten comprobar que Metoro no necesitaba añadir *maitaki* para usar *ka piripiri*. No hay una segunda lectura oral de 200.200.011 en estas líneas.

## Prueba sin alinear palabras con signos

En cada una de las 83 líneas se examina el propio segmento W, el anterior, el siguiente y dos posiciones después. Se exige la etiqueta oral 47 sin distinguir artículos ni preposiciones. Se respeta el orden de [la capa principal](../baston/notasRecitado.md) y no se cruza el límite del renglón. Las dos ediciones arrojan la misma tabla porque comparten la voz.

| Forma oral | Ocurrencias | 47 en W−1 | 47 en W | 47 en W+1 | 47 en W+2 | *henua* en W+1 y 47 en W+2 |
|---|---:|---:|---:|---:|---:|---:|
| *piripiri* | 3 | 0 | 0 | 0 | 1 | 1 |
| *pipiri* | 18 | 2 | 0 | 1 | 0 | 0 |
| *piri* | 7 | 0 | 0 | 2 | 1 | 0 |

En [Bv10 W14](https://kohaumotu.org/rongorongo_org/metoro/bv10.html) figura *raua* en el propio segmento. En [Aa6 W45](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=21) el siguiente segmento tiene *tau avaga*. Las tres líneas con *piripiri* contienen en algún punto 002 y *maitaki*. Su mera presencia en la línea, sin atender a la distancia, haría perder esta diferencia.

## Lo que sí se repite

Hay **100 segmentos** con 47. En 24 se oye exactamente *te maitaki* y en nueve únicamente *maitaki*. En 11 de los 100 el segmento anterior contiene *henua*. En 16 lo contiene el siguiente. Las categorías pueden solaparse. El orden de los dos términos por sí solo no identifica una fórmula fija de unión.

La palabra simple *piri* precede inmediatamente a un segmento con *maitaki* en Bv12 W11 y Aa6 W38. Este último ejemplo es especialmente útil. De los seis pares de menciones de *maitaki* separadas por un segmento intermedio en todo el recitado, solo en Aa6 contiene ese intermedio el código 28 de *tagata*. En el dibujo hay precisamente una figura 200 entre dos 002a contados por componentes. Se trata de un control seleccionado tras ver las formas, no de una predicción ciega.

La división W procede de la edición de la recitación. Dos W pueden pertenecer a una misma cláusula. La falta de un cierre oral obligatorio deja abierta una construcción local en Aa5. Véase [el contraste gráfico con Aa6](trazoCierre.md).

Reproducción con `node cotejo/vozCierre.js --verificar`.
