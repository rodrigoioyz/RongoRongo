# B761 · Dónde acaba la serie si se ocultan 009 y 006

31 de diciembre de 2026 · [Código](cierre009.cjs) · [Series detectadas](cierre009.tsv) · [Posiciones de las bases](marcas009.tsv) · [Sensibilidad](sensibilidad009.tsv) · [Dibujos](dibujosSerieH11.tsv)

**En Tahua, H, P y Q, la figura con punta y la figura con mano ocupan dos posiciones consecutivas, la penúltima y la última de una serie.** En ningún testigo de este pasaje se elige una en lugar de la otra. En las dos series completas de diez marcas de la transcripción con letras son las posiciones novena y décima. No cabe inferir que sean los numerales nueve y diez.

[Horley (2013, pp. 53–54, fig. 12)](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) ya asignaba la pareja de Pr5 a la lista anterior al bloque delimitado por los signos 015 y 022. [Barthel (1958, p. 287, n. 2)](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=29) había propuesto una lista de diez *to’a*. [B759](serieH11.md) buscó los pares de grupos con 009. La pregunta aquí es si se puede recuperar su posición usando solo la distribución de **065 y 066**, incluso cuando faltan o se discuten partes de la lista.

## Detección sin ver los remates

El programa reduce cada línea a tres categorías. Las bases 065 y 066 se marcan por igual. Las lagunas, las barras y los elementos descartados cortan el recorrido. Cualquier otra base legible se representa con el mismo valor, incluso 009, 006, 700 y 554. Primero se localizan series máximas entre marcas. Solo al terminar se revelan las figuras. Se cuentan componentes, no casillas, porque un grupo como Pr5:25 lleva dos 066.

Con hasta dos componentes intermedios, la capa T da **ocho** series con tres o más marcas. Las cuatro más largas terminan con la pareja. Ninguna de las otras cuatro la contiene. En la tabla, el intervalo va del primer al último campo marcado.

| Línea | Campos T | Marcas recuperadas | Penúltimo y último campos | Después |
|---|---|---:|---|---|
| Aa1 | 35–46 | 10 | 065.009 → 065.006y | 004 |
| Pr5 | 20–31 | 10 | 066.009 → 066.006 | 554 |
| Qr5 | 31–38 | 6 | 066y.009s → 066y.006 | 554b |
| Hr5 | 40–47 | 6 | 066y.009.549 → 066y.006.549 | 554 |

Las otras series son Ab4:45–47, Br9:20–27, Qr5:27–29 y Hr2:7–11. La lectura dudosa de Qr5:30 separa dos tramos. En D2 se recuperan diez marcas en Q y siete en H. Ni I 11 ni I 13 forman una serie de tres marcas con esta regla. Las capas reeditan las mismas piezas.

## Controles que cambian el resultado

Se probaron de uno a cuatro componentes intermedios y de tres a diez marcas mínimas. Con un solo componente permitido, Pr5 se corta antes de los dos 022 y Hr5 se corta al pasar por 009 y 549. Con dos o tres, las cuatro series de seis o más marcas en cada capa conservan el cierre. Con cuatro se agrega Br9, con siete marcas y **sin** ese cierre. La elección del corte es exploratoria, hecha con los ejemplos ya conocidos. El enmascaramiento prueba que el algoritmo no necesita leer los remates durante la detección. No hace de los cuatro ejemplares cuatro predicciones independientes.

En A, la [serie de 022 ya estudiada](../serie022/limites022.md) va antes de la serie de 065. En P, el 554 que abre la serie de 022 viene después de los dos remates. Véase también el [alineamiento de Pr5 y Qr5](https://richardsproat.com/ror/matches/Pr05_Qr05.html). El par se mantiene en el extremo de la lista de cuerpos repetidos aunque cambie la posición de la otra lista. Es un argumento a favor de su pertenencia a la primera. Queda abierto si los dos remates son dos entradas ordinarias de orden fijo o una fórmula especial de cierre.

## Alcance lingüístico

La propuesta de De Laat para Aa1 asigna *u-nga* y *u-i* a la pareja. [Horley (2013, p. 57)](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) señala el problema de acomodar las partículas gramaticales en esa lectura. La segmentación de los dos lugares no comprueba los sonidos de De Laat ni la traducción de Barthel. Tampoco aporta una lectura opuesta cuando se invierte la punta.

Reproducción desde la raíz con las [entradas de B755](censoH11.md), `node brechas/cierre009.cjs cotejo --verificar`. En el detalle, «salto» es el máximo número de componentes intermedios. En la tabla de marcas, «desdeFin» vale 1 para la última y «=» indica que no hay componente entre dos marcas consecutivas.
