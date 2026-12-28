# Cuántas personas exigiría la hipótesis al separar V13 y 13

**B307–B309 · 28 de diciembre de 2026** · [Programa](costeNombres.js) · [Desglose por nombre y sentido](costeNombres.json) · [Regla de partida](dosProgenitores.md)

## B307 · A qué forma puede llegar la voz

En el [inventario por signo de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf) las entradas de V1 y V13 omiten varias ocurrencias que sí figuran en su propia [transcripción continua](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf). Para cotejar formas se prefirió la segunda, localizada con los vecinos. Se indican aquí las grafías de la edición, sin interpretar V como una diferencia fonética.

| Centro de Barthel | Ejemplos de voz para el grupo suelto | Tras 090.076 en el Bastón | Tercer campo del par con 021 |
|---|---|---|---|
| V13 | Br5, Er4, Ev6 | I3 #30, I5 #7 y #115, I6 #65 | D291 |
| 13 | Ninguno en las 83 líneas | I13 #48 | 755 |
| V1 | Aa2, Br10, Bv6, Ev4 | I4 #95, I6 #95, I7 #61 | 224 |
| 87 | Ninguno seguro según Barthel | I3 #65 | En los otros tres casos, con 021, D291, 224 y 755 |

Son índices del centro en I.csv. En la transcripción continua se puede localizar V13 en Er4 entre 386.3 y 8, y en Ev6 entre dos 400.65. El [índice](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf) solo consigna Br5 y cuatro casos del Bastón bajo V13. La [revisión de Tahua](tahuaDosCodigos.md) explica por qué no se da voz al 87 de I3 usando Aa2, Aa8 y Ab7.

**Consecuencia para el par más favorable.** El 13 que precede a 755 en I13 es justo el único de los cinco seguros que no lleva V en el impreso. El [cotejo de límites](extremos090.md) favorecía ese par, pero atribuirle *henua* exige demostrar que 13 y V13 comparten la lectura. En el otro miembro del par hay además una duda impresa sobre 21 en I6. No se suman dos pruebas que dependen de grafías diferentes.

## B308 · Permitir lecturas distintas para 13 y V13

Separar V13, 13, V1 y 87 permite 16 reglas fijas para el sexo del progenitor. Los seis pasajes conocidos dejan dos reglas con el progenitor a la izquierda. En ambas, V13, 13 y V1 quedan de un lado y 87 del otro. En las trece ventanas sin 076 final **ninguna de las 16 funciona en ninguno de los dos sentidos**. Incluso al retirar todos los 13 y V13 quedan nueve ventanas sin regla fija. El conflicto aún se puede formar con V1, 87, el par de 224 y el 87 de I3.

El par de 755 aislado admite ocho de las 16 reglas en cada sentido. Las reglas que sirven en un sentido no tienen por qué servir en el otro. La existencia del par no establece ni el sexo ni el orden genealógico.

## B309 · Permitir homónimos y medir el mínimo

Aquí se permite que una grafía designe varias personas. Se mantienen separados los nombres diferentes, incluidos 090 y 021:090. Para cada grafía de adulto se necesita una persona por cada sexo atribuido. Para cada grafía de niño se necesita, como mínimo, el mayor entre el número de madres distintas y el de padres distintos. Este mínimo se alcanza emparejando adultos de lados opuestos y dejando sin pareja los sobrantes. Los inventarios de ambos extremos son disjuntos en esta muestra, lo que el programa verifica. Así no se crean ciclos por esta construcción.

| Filas | Mínimo de personas extra con progenitor a la izquierda | A la derecha |
|---|---:|---:|
| Seis conocidas | 0 | 4 |
| Las 16 ventanas | 3 | 8 |
| Las 13 sin 076 final | 1 | 7 |
| Las 11 de estas con cierre inmediato | 1 | 5 |
| Las 12 sin 076 final ni I3 #65 | 0 | 6 |

Las cifras cuentan personas **además** de una por grafía. Se minimizan por separado sobre las 16 reglas. En las 13 ventanas, las únicas reglas que alcanzan el mínimo de uno a la izquierda son las dos sugeridas por los seis casos de partida. Exigen separar el 090 de I3 #65 de los demás 090 simples de la muestra. Con esas mismas reglas aplicadas al revés harían falta once personas adicionales. La cifra de siete de la tabla se obtiene cambiando también la regla.

Esto mide cuánto hay que flexibilizar las identidades para mantener la interpretación. Si el 090 de I3 #65 fuera una abreviatura de 021:090, se estaría permitiendo además que una persona use dos grafías. También es posible que 090 sea un título o que las ventanas expresen relaciones diferentes. El recuento no distingue esas posibilidades. La preferencia por el extremo izquierdo es condicional a tratar las ventanas como filiación y penalizar los homónimos. El corpus sigue siendo simétrico al intercambiar madre y padre.
