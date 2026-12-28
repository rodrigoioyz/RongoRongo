# ¿Pasa el resultado de una entrada a la entrada siguiente?

**B128 · 27 de diciembre de 2026** · [Criterios](planPapeles.md) · [Código](sucesion.js) · [Todas las transiciones y direcciones](sucesion.json)

## Control histórico sin usar el Bastón

[Horley, Davletshin y Wieczorek, *How Many Scripts Were There on Easter Island?*, pp. 383–384](https://www.academia.edu/43898597/How_Many_Scripts_Were_There_On_Easter_Island) publican dos series donde se indica de quién es hijo el personaje presentado. Se identificó a los individuos por el nombre completo y la filiación publicada, sin usar la posición de los signos.

| Testimonio | Transiciones contiguas | El presentado reaparece como padre del siguiente | Sentido inverso |
|---|---:|---:|---:|
| Manuscrito E, Hiva, entradas 1–10 | 9 | 8 | 0 de 8 comparables |
| Manuscrito H, entradas 20–30 inclusive | 10 | 7 | 0 de 10 |

La cuenta usa identidad del referente, sin distinguir capital inicial ni la longitud variable de una vocal en el nombre de la entrada E5. Se conservan los hermanos y los saltos de sucesión. En E1 no hay padre expreso. En H se siguieron las once entradas numeradas del extracto, sin inferir su cantidad de la descripción general. El programa conserva identificadores locales de persona y padre, con un nulo para E1. Estas son anotaciones de los textos citados, no equivalencias de glifos.

Estas listas muestran cómo sería una filiación explícita de nombres conservados. No toda cosmogonía, genealogía ni lista de personajes exige una cadena así. El sentido puede invertirse si se remonta el linaje. La prueba examina ambas direcciones.

## Las seis direcciones en I

Hay 115 transiciones en las que ambos tríos se conservan y se tocan en la misma línea. La fila identifica el puesto de partida y la columna el puesto de destino de la **siguiente** entrada. Solo para esta tabla se retira del primer puesto el 076 terminal. Se conservan las letras y la composición.

| De / a | X siguiente | Y siguiente | Z siguiente |
|---|---:|---:|---:|
| X | 2 | 0 | 2 |
| Y | 0 | 1 | 2 |
| Z | 3 | 2 | 0 |

**Ningún sentido predomina.** Apenas 3 de 115 enlazan Z con X, frente a 2 que enlazan X con Z. De los tres, dos comparten el mismo final 011 – 090 antes de 090.076, I12 #26 e I14 #71. El otro es I3 #12, con 700 antes de 700.076. Los tres se dan sin barra. El ejemplo local de I14 ya se conocía en [B36](funcion076B.md). La comparación de todas las direcciones es la parte nueva.

Entre las 25 transiciones con barra común hay cero Z→X literales al quitar 076 y un X→Z. Otras 89 no tienen barra y una la tiene solo en I.csv. Al quitar letras aparece un cuarto Z→X, I12 #29, donde 090f se compara con 090. Tras quitar las letras y conservar el 076 entero ninguna de las dos direcciones X/Z puntúa. Devolver 076 al grupo en esta selección impide por construcción que pueda ser idéntico a un interior sin 076.

El programa invierte o conserva el orden de cada línea entera en las 16 384 combinaciones y toma la mayor de las tres diferencias absolutas para cada combinación. La cola ajustada para X/Z es 1 con letras y 0,90625 sin letras. Retirar I3, I12 o I14 borra el exceso literal de uno. El control presupone reversibilidad de las líneas bajo la hipótesis nula y no afirma que las direcciones físicas de lectura sean intercambiables.

Una transcripción de **un campo completo por persona, con repetición contigua regular del mismo nombre**, no describe estos 115 enlaces como describe las dos listas. Las comparaciones históricas utilizan referentes, las gráficas solo identidades de grupos. No se ha descartado el uso de títulos, la variación gráfica, un nombre repartido entre varios grupos ni la ausencia de filiación.

Ejecutar `node baston/sucesion.js I.csv --verificar`. En los controles por línea las tres diferencias van en orden XY, XZ, YZ.