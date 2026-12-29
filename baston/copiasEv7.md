# Cuatro repeticiones de te takaure permiten localizar 090f sin una lista de nombres

**B207–B208 · 28 de diciembre de 2026** · [Criterios registrados](planCopiasEv7.md) · [Programa](copiasEv7.js) · [Resultados completos](copiasEv7.json) · [Fotografía](cotejoFlancos.md)

**Resultado.** Si se usan solo segmentos orales enteros que se repiten cuatro veces y se busca cualquier grupo con un mínimo de cuatro copias, Ev7 da una sola correspondencia en cada edición. Las cuatro expresiones *te takaure* seleccionan cuatro de los ocho 092. Entre la primera y la segunda queda el puesto de 090f. D2 lo coloca frente a *te makere*. D1 lo permite, con una alternativa. El cálculo no necesita la clasificación de cinco voces de [B198](vozFlancos.md). Sigue dependiendo del mismo recitado y se diseñó después de verlo.

## B207 · Dónde cae la palabra que no se usó

En [Ev7, recitado de Metoro](https://kohaumotu.org/rongorongo_org/metoro/ev07.html), solo la secuencia completa de códigos 3.674 se repite al menos cuatro veces. Al desplegar los códigos es *te takaure*. En la escritura tres grupos se repiten al menos cuatro veces, 001, 035 y 092. Se permite desplazar la serie entera libremente. La suma de diferencias absolutas entre distancias consecutivas debe ser 0 o 1. El programa no conoce la equivalencia léxica, ni busca 090, 092 o *makere* para ajustar las distancias.

| Serie | 1.ª aparición | 2.ª | 3.ª | 4.ª | Distancias |
|---|---:|---:|---:|---:|---|
| Voz W | 10 | 22 | 26 | 28 | 12, 4, 2 |
| 092 de D1 en dirección del recitado | 9 | 20 | 24 | 26 | 11, 4, 2 |
| 092 de D2 en dirección del recitado | 9 | 21 | 25 | 27 | 12, 4, 2 |

* **D2**. Dentro del primer intervalo el desplazamiento W − G es uno. G10 cae en W11. Los vecinos G9 y G11 quedan en W10 y W12. Ninguna de las dos últimas palabras centrales del trío se empleó para localizarlo.
* **D1**. Hay diez grupos interiores y once segmentos, W11 a W21. Si se deja uno sin pareja, diez repartos conservan W11 en G10 y uno, el que deja fuera W11, le asigna W12. El recuento no da la probabilidad de una lectura. Si se permiten además pérdidas compensadas en ambos lados, la ambigüedad es mayor, véase [B197](vozFlancos.md).
* **Qué origina la diferencia.** Las dos versiones tienen G13 = 092 y G14 con 009. D1 reúne 244.003 en G15. D2 da 003 y 244 en G15 y G16. Las dos siguen con 739, 001 y 092. La decisión editorial que explica la diferencia de longitud está **después de G10**. Si se asignan los dos segmentos correspondientes al grupo que D1 reúne, también se conserva W11. No es obligatorio que el recitador haya repartido así las palabras.

El [impreso de Ev7, p. 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66) y la [franja histórica](cotejoFlancos.md) sitúan 090f entre dos 092. La expresión predicha por la posición es *te makere*. Se elimina una dependencia de la lista léxica de Barthel. La repetición solo permite identificar estos cuatro puestos de *te takaure*, no traducir todos los 092 por una misma palabra.

## B208 · Controles que debilitan una lectura automática

Se comprobó el criterio de [B206](planCopiasEv7.md) en las otras 82 líneas. Una pareja es un tipo de segmento y un tipo de grupo dentro de una línea. Una ruta representa una elección concreta de las copias gráficas. Una pareja puede tener varias rutas, incluidas una exacta y otra con un paso de diferencia.

| Fuera de Ev7 | Líneas con pares elegibles | Líneas con ajuste | Pares elegibles | Pares con ajuste | Rutas exactas | Rutas de coste 1 |
|---|---:|---:|---:|---:|---:|---:|
| D1, al menos 4 | 24 | 7 | 50 | 7 | 2 | 14 |
| D2, al menos 4 | 23 | 6 | 53 | 6 | 3 | 11 |
| D1, al menos 3 | 41 | 21 | 272 | 38 | 16 | 56 |
| D2, al menos 3 | 41 | 18 | 288 | 37 | 14 | 51 |

**Tres copias.** En Ev7 se añade *te henua* en W19, W21 y W27. Ahora hay seis pares posibles. Tres admiten un ajuste en cada edición, entre ellos *te henua* tanto con 092 como con 035. Los dos últimos cruces tienen al menos una ruta exacta cada uno. No se adopta ninguno como glosa. El intervalo equidistante admite coincidencias con signos distintos.

**Retirar una copia.** Al dejar fuera W10 desaparece toda posibilidad de reconstruir G10 desde el interior de las referencias ajustadas. Al retirar W22 o W26 sobrevive una ruta en cada edición. Al retirar W28 aparecen tres rutas en D1 y dos en D2 y algunas ya no encierran el objetivo. Un valor nulo para toda la proyección en el JSON significa que G10 quedó fuera del tramo. Un valor nulo dentro de la lista indica un grupo sin segmento.

**Giros.** De 45 giros, 27 permiten un ajuste de coste máximo 1 en cada edición. Los 27 son exactamente los que mantienen juntas las cuatro posiciones sin atravesar el corte, giros 0–17 y 36–44. Todos son exactos en D2 y ninguno lo es en D1. Como el cálculo admite un desplazamiento inicial libre, el giro apenas perturba esos casos. No respalda la singularidad de la lectura.

### Control adicional tras observar los giros

Se enumeraron también todas las formas de situar cuatro menciones distintas en 45 puestos. Para cada conjunto se ensayan todos los grupos gráficos elegibles de Ev7. Se cuenta una sola vez cada conjunto que admite al menos una ruta del tipo indicado.

| Sobre 148 995 conjuntos | Con una o más exactas | Con coste mínimo de 0 o 1 | Una sola ruta en total de coste 0 o 1 | Una sola ruta y es exacta |
|---|---:|---:|---:|---:|
| D1 | 1741 | 9121 | 4513 | 1075 |
| D2 | 1689 | 9114 | 4717 | 1144 |

El ajuste exacto es menos habitual al dispersar libremente las cuatro menciones que al conservar su ritmo. La poesía, la enumeración o la descripción de figuras podrían conservar ese ritmo. Los conjuntos equiprobables no modelan la conducta de Metoro. **La fracción no mide la probabilidad de acierto de una traducción.** Este recuento se agregó después de ver el resultado de los giros y se contrastó también construyendo las distancias desde los subconjuntos gráficos.

### Reproducción

Desde la raíz, `node baston/copiasEv7.js --verificar`. Se usan los 83 registros de cada edición de la matriz de R045. Los sufijos de las figuras no forman parte de la búsqueda de copias. En la salida se incluyen todas las parejas de Ev7 y, en el resto, los recuentos por línea elegible y las parejas que pasan el umbral. Los códigos 0 y 999 se excluyen como candidatos, sin borrar sus posiciones.
