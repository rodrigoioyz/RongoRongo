# La diferencia entre un 076 unido y uno suelto al mirar 090

**B170 · 27 de diciembre de 2026** · [Plan](retornoSetenta.md) · [Código](trazosNoventa.js) · [Los 38 casos simples y las restantes composiciones](trazosNoventa.json) · [Recortes del calco](calcoNoventa.js)

Se vuelve al orden de los campos de I.csv. No se pide una longitud de entrada, una barra ni un inicio posterior. Se separan los grupos que son un 090 o un 090f entero de cualquier unión con otro signo. La terminación de la izquierda debe ser 076 sin letra al final de un compuesto legible.

| Forma actual | Total | Tras un compuesto terminado en 076 | Tras 076 suelto | El grupo anterior lleva f | Vecino izquierdo incierto o ilegible |
|---|---:|---:|---:|---:|---:|
| 090 | 35 | 0 | 2 | 2 | 5 |
| 090f | 3 | 2 | 0 | 1 | 0 |

Los dos casos de 090f detrás del compuesto son I8#114 e I11#123. Solo en I11 el grupo anterior también lleva f. En I12#31 el anterior es 530 y el signo va seguido de barra. Por separado, el único grupo que incluye el componente 090f junto a otra cifra, I5#90, sigue a 366.076. [Gv3](fotosNoventa.md) proporciona un ejemplo exterior de 090f después de 044f y sin 076 a su izquierda. Por tanto, la presencia de la letra f no exige un compuesto anterior con 076.

## La única línea que permite variar la comparación internamente

**I8#59** se ve entre 168 y 470.076.

![El cuerpo liso de 090 en el centro, tras la figura curva de I8](marcas/I8-090.png)

**I8#114** se ve entre 024.076 y 050.

![Los salientes de 090f después de 024.076 en I8](marcas/I8-090f.png)

En I8 hay una aparición de cada forma y un solo compuesto inmediatamente anterior a una de ellas. Si se conserva la cantidad de letras f en cada línea, esta es la **única** línea en que se puede cambiar la cuenta. I11 aporta una coincidencia forzada y en I12 ningún grupo anterior de la comparación termina así. Se excluyeron los vecinos no legibles. La distribución exacta por línea da la misma probabilidad a una y dos coincidencias, 0,5 para cada valor. La evidencia disponible no permite llamar a f una marca de función gramatical. En los catorce tipos que admiten forma simple con f y sin ella en este inventario ningún contraste bilateral por línea favorece una regla común. El cálculo conserva las posiciones y distribuye las letras entre los casos de cada mismo número y línea por la distribución hipergeométrica. Se suman las coincidencias de líneas mediante convolución.

## Dos comparaciones que cambiarían si se fusionase el signo suelto

![I1 con el perfil de ave, 076 separado y 090](marcas/I1-076-090.png)

En I1#78 aparece `430 – 076 – 090 – 071.065.076`.

![I10 con el grupo estrecho, 076 y el 090 anterior al pez](marcas/I10-076-090.png)

En I10#87 aparece `005 – 076 – 090 – 700.076`. Las matrices y el [impreso, pp. 70 y 73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=28) aíslan el 076 en ambos casos. Son detalles del mismo [calco de Barthel](calcoNoventa.md). La circunstancia que se contrasta es la unión gráfica, no la simple vecindad del número.

## Una propuesta oral que sí se puede contrastar

[B136](anclasAa2.md) había situado dos veces *ihe hakaua* sobre 090 en Aa2 mediante los vecinos. Se encontró la misma frase en [Ab5](https://kohaumotu.org/rongorongo_org/metoro/ab05.html), tras dos apariciones de *e haha*. En las matrices se ve 006 – 090 en Ab5 y Er4, y solo en D2 también en Ab6. Antes de utilizar el texto de Ab5 para identificar el grupo, ocultar 090 y *ihe hakaua*. Comparar las repeticiones de los grupos vecinos con las de sus segmentos orales, usando por separado la mano 006 con *rima* y el pez 700 con *ika* como candidatos a ancla. Requerir un desplazamiento único apoyado en dos pistas distintas y declarar los empates. Censar la frase completa, *hakaua* y las formas de gestación o nacimiento en las líneas con 090, sin adjudicar a varios signos una misma mención. Un acierto en otra línea de Tahua sirve de contraste dentro de Metoro, no de testigo oral independiente.

`node baston/trazosNoventa.js I.csv --verificar`
