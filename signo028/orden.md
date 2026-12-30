# B705 · Los dos motivos compartidos cambian de orden

[Condición fijada en B704](empalme.md) · [Programa](orden.cjs) · [Todas las coincidencias](tiras.tsv) · [Pares disjuntos](pares.tsv) · [Resumen](orden.tsv)

El criterio estricto **no se cumple**. Con dos apariciones exactas en todo el corpus por cada tira de cuatro componentes, ninguna de las 288 parejas de líneas presenta dos tiras disjuntas. La única tira numérica compartida de frecuencia dos es 001–074–001–074. Aparece en Ab2 y Qr8. En cambio, 306–003–028–095 tiene frecuencia cuatro en T y D1 y cinco en D2.

|En las 288 comparaciones, sin límite de frecuencia|Alguna coincidencia|Dos tiras disjuntas diferentes|Dos en orden inverso|
|---|---:|---:|---:|
|T numérico o D1|6|3|1|
|D2|7|3|1|
|T respetando todas las letras|3|0|0|

Al levantar el límite, condición exploratoria, los tres pares con dos tiras por números son Ab3/Qr3, Ab5/Qr3 y **Ab2/Qr8**. Sólo en este último se invierte el orden entre las dos. La tabla de frecuencias muestra también topes intermedios para identificar qué depende de la edición.

- En Ab2 empieza 306–003–028–095 y, 53 componentes más tarde en T, comienza el doble 001.074x.
- En Qr8 comienza el doble 001.074x y seis componentes más tarde arranca 306–003–028–095.
- Las dos copias de 001.074x coinciden hasta en las letras. Las del primer motivo no, ya que Ab2 escribe 028.095x y Qr8 tiene 028x.095j.

Esto permite dudar de una copia continua, signo a signo, de una línea en la otra. Tampoco prueba que se hayan invertido dos unidades de significado. La distancia, el largo de las líneas y el número de formas repetidas varían. Los 288 pares comparten líneas, y una coincidencia única observada después de explorar no equivale a una probabilidad de 1/288.

Las ventanas son contiguas y sin signos desconocidos. Las posiciones i y j se cuentan desde cero dentro de la secuencia procesada. El campo letra vale 1 al conservar los sufijos. Infinity indica que no se limitó la frecuencia.
