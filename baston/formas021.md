# El círculo 021 y los extremos de los grupos

**B252–B253 · 28 de diciembre de 2026** · [Observación de partida](medirOtraEdicion.md) · [Programa](formas021.js) · [Detalle de 021 y de todos los apilamientos](formas021.json)

## B252 · Un círculo que no llena la altura del renglón

[Barthel, 1958, p. 162, nota 2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=172) describe 021 como un círculo pequeño y explica que la forma normal no se amplía hasta ocupar el alto de la línea. En la [p. 42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=52) los dos puntos indican signos uno encima del otro. Esto aporta un criterio de dibujo, sin implicar que 021 represente el objeto redondo que se le pueda parecer ni que sea un prefijo hablado.

En I.csv las **24 apariciones legibles** de 021 se reparten en 12 apiladas como primer código del grupo y 12 formas reducidas escritas en campo propio con h o t. Queda fuera 021h? de I14. En D2 se invierte el orden de las dos bases en los cinco grupos con 090 y 076. Esto apoya describir el círculo por su disposición y posponer la decisión del orden oral.

| Forma en I.csv | Total | Termina en 076 | Sin 076 | Sin 076 que preceden a otro inicio o barra entre los evaluables |
|---|---:|---:|---:|---:|
| 021 apilado | 12 | 8 | 4 | 3/3 |
| Otros apilamientos | 23 | 7 | 15 | 12/14 |
| 021h o 021t en campo propio | 12 | 0 | 12 | 2/12 |

Se exige que el inicio de la columna derecha tenga una base y termine en 076. La barra debe pertenecer a las 96 comunes. En el segundo renglón 076:011 contiene 076 en posición inicial, de ahí que las dos columnas centrales no agoten el total. Las dudas en el siguiente grupo afectan a I10 #90 y a I6 #87. Si se admiten como inicios las lecturas posibles de 451?.076? y 720V?.076 pasan a 4/4 y 13/15. Se trata de una sensibilidad, no de correcciones al CSV.

En los apilamientos sin 076 aparecen 021:049f ante 451.076, 021:095 antes de barra y 021:092.071 ante 090.076. Seis de los doce 021 reducidos en campo propio aparecen **justo después** de un inicio. Cuando se apartan los cinco casos que motivaron la prueba quedan tres de siete apilamientos de 021 con 076 final. No se sostiene que 021, por sí mismo, señale específicamente una apertura o un cierre. El contraste de los apilamientos con 021h y 021t afecta a la forma en que se agrupan signos. No obliga a asignarles significados distintos.

## B253 · Qué otros signos se pueden poner junto a 090

Nueve apilamientos legibles de I incluyen 090. En seis se añade 076, en tres no.

| Elemento apilado con 090 | Con 076 | Sin 076 |
|---|---|---|
| 021 | I4 #82, I5 #23, I6 #53, I8 #76, I13 #11 | Ninguno en esa grafía |
| 600 | I2 #111 | I4 #51 |
| 009 | Ninguno | I12 #53 |
| 050 | Ninguno | I12 #92 |

El **600:090.076** de I2 precede a 050h – 050, no a 087. En los tres casos sin 076 el grupo apilado precede a un nuevo comienzo. En I13 #82–83, 021h y 090 son dos campos sucesivos. D2 Ia13 #81 los une en 021.090, entre 071 y 600. No se agrega como sexto ejemplo de 021:090.076 ni como equivalente seguro del compuesto. En esa misma línea aparece un 021h inmediatamente después de 021:090V.076.

**Conclusión de trabajo.** En 021:090.076 se distingue una forma modificada de 090 y se conserva la marca inicial 076. En I4 e I5 la forma con círculo permite distinguir el segundo comienzo del primero. [El contraste por sustracción](quitar021.md) no aísla la contribución lingüística del círculo. También hay apilamientos de otras bases en posiciones equivalentes. No se justifica identificar 021 con un numeral, una persona, un determinante o una sílaba.

## Sensibilidad pendiente del caso I6

En la misma [página 162, nota 6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=172), Barthel analiza **150** como 076 dentro de 070. Hay un 150 justo antes del triple de I6 y otro antes de 090.076 – 087.078 en I4. El inventario del CSV ya muestra también 150.076 y 070.076. Comprobar qué cambia si se considera el 076 interno un posible comienzo. Buscar todos los lugares de 150, 070.076 y 087.078 y comparar los dos pasajes sin retirar en silencio el 078. Esta comprobación surge después de conocer los lugares de I4 e I6.

Ejecutar `node baston/formas021.js I.csv tablets.json --verificar`. Se registran por separado las formas literales, los demás apilamientos, los candidatos analizados junto a 090 y la lista de puestos de ambas matrices.
