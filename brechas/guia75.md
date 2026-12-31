# B899–B911 · Qué distingue a 004.064 de 073.006

31 de diciembre de 2026 · [Etapa anterior](guia74.md) · [Diseño y antecedentes](planPoste.md) · [Fuentes históricas](fuentesPoste.md) · [Control de reproducción](verificarPoste.cjs)

**La predicción más precisa es local.** Si se sabe que el segmento del recitado de Aruku Kurenga contiene *to* seguido de una palabra, 004.064 permite localizar las cinco menciones de *to toga* con un solo caso adicional, *to kava*. Sigue abierta la lectura del signo grabado. La mejor muestra de brazos levantados se encuentra en otra figura de Mamari.

## Qué se puede afirmar

| Pregunta | Evidencia | Evaluación |
|---|---|---|
| ¿004.064 es un poste? | [B907](patronToga.md) y [B908](ciegoTo.md). Al ocultar la palabra siguiente a *to*, la ubicación del grupo selecciona 6 de 140 W a un W de distancia en T. Se recuperan 5/5 *to toga*. El siguiente tipo de 180 recupera uno. D2 recupera 4/5. | La asociación con la fórmula de Metoro es clara dentro de B. La glosa histórica y el léxico favorecen un soporte o puntal. No permiten identificar su uso específico ni descartar todos los demás sentidos de *toga*. |
| ¿073.006 es una mano levantada? | [B905](triadasPoste.md). Dos frases de Bv12 se refieren a *rima* y *oho* después de *pahu*. [B904](marcoKahi.md). Ninguna de las tres menciones explícitas de *rima i/ki ruga* tiene 073.006 a dos W. | Los calcos muestran una extremidad elevada con dedos. Encontramos contextos de mano y movimiento. La traducción fija «levantar la mano» carece de confirmación. |
| ¿El cambio de extremo introduce acción? | [B900](crucePoste.md) y [B901](eleccionPoste.md). De 30 grupos con voz, solo Aa2 G13 distingue las predicciones. La distinción desaparece en el impreso de Barthel. [B906](accionMismaBase.md). En otras bases, 3/12 de dedos abiertos y 2/5 de horquillas tienen *ka*, *ku* o *kua* en el centro. | Sin indicio de una transformación regular. En Bv10 cambian a la vez la base y el extremo. En paralelos sin recitado, como Gr2 y Kr2, la alternancia aislada es compatible con variación gráfica. |

## Dos resultados que se pueden revisar en los dibujos

1. **Tahua permite distinguir dos objetos contiguos en la voz.** En [B902](anclas094.md), las dos caras repiten el final 001 – 045/046 – 004 – 094 dentro de grupos mayores. A *henua / X / ihe* le sigue *toga* en ambos casos. En [B903](huecoEv7.md), cinco posiciones simétricas de Keiti ubican *te toga* en el sexto puesto, pero el dibujo es dudoso. [B909](togaLateral.md) recupera otras dos menciones en Tahua examinando los vecinos de 004.064, sin sumar las recuperaciones al resultado principal.
2. **Mamari conserva una misma descripción corporal en dos disposiciones.** En [Ca5](marcoKahi.md), los tres peces con *etoru kahi* y el pez con *te kahi* ayudan a localizar dos figuras con los brazos arriba. A un lado, 001 y 214 separados acompañan a *te henua / tuu te rima i ruga*. Al otro, con contacto en el calco, se oyen *te henua / haro rima i ruga*. Se mantienen las dos expresiones aunque el primer término de la segunda varía. [B910](fuentesPoste.md) detalla por qué el límite entre grupos depende de la edición.

## Alcance y prueba pendiente

Un grupo G es una unidad editorial. Un W es un segmento oral. El margen equivale al número de W admisibles a cada lado del centro estimado. El código de agrupación cambia entre registros. Las cuatro transcripciones no constituyen cuatro testigos independientes. Las alineaciones de Metoro pueden reflejar descripción, recitación o recuerdo de fórmulas. La prueba de ocultación es retrospectiva y no equivale a una predicción en una tablilla desconocida.

La condición que falta para separar la función de 006 y 064 es una alternancia segura del extremo con la misma base, un contexto paralelo y una correspondencia oral que discrimine las dos lecturas. El caso de Aa2 carece de acuerdo gráfico. Gr2 y Kr2 carecen del recitado necesario. La prueba de *to toga* tampoco tiene ejemplos fuera de B. Por ello los resultados no autorizan una traducción continua ni un silabario.

## Reproducción

Se emplean Node.js 24, los mismos insumos de [B898](guia74.md) y los [calcos RRC fijados por identificador Git](calcosPoste.tsv). Desde la raíz del proyecto, con los insumos en `cotejo`, los diez primeros programas verifican 36 tablas calculadas. El último coteja el inventario de 43 calcos, los enlaces internos y los resultados centrales. La clasificación visual ya existía en [B892–B893](rasgosPunta.tsv). No se redistribuyen imágenes.

```sh
node brechas/crucePoste.cjs cotejo --verificar
node brechas/eleccionPoste.cjs cotejo --verificar
node brechas/anclas094.cjs cotejo --verificar
node brechas/huecoEv7.cjs cotejo --verificar
node brechas/marcoKahi.cjs cotejo --verificar
node brechas/triadasPoste.cjs cotejo --verificar
node brechas/accionMismaBase.cjs cotejo --verificar
node brechas/patronToga.cjs cotejo --verificar
node brechas/ciegoTo.cjs cotejo --verificar
node brechas/togaLateral.cjs cotejo --verificar
node brechas/verificarPoste.cjs cotejo --png=cotejo/RRC-64%
```
