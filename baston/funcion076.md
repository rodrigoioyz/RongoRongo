# ¿Qué hace 076 en el Bastón?

**B31 · 27 de diciembre de 2026** · [Plan B30](planTres.md) · [Índice](README.md)

**Conclusión.** En el orden de Barthel, el compuesto que termina en 076 ocupa con gran preferencia la primera posición después de una barra. Esto permite orientar un tramo del Bastón. La evidencia es sobre el compuesto completo. Aún no separa el aporte del signo base del de 076, ni distingue una función gramatical de una convención de escritura.

## Las dos caras de una barra

Leí las páginas impresas 70–74 de [Barthel (1958)](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf). Izquierda y derecha son el orden de transcripción. Se incluyen los separadores internos, aunque los dos vecinos estén impresos en renglones o páginas diferentes. I1 termina en la p. 71. I7 incluye la barra después de 21:95, fácil de perder en el reconocimiento automático. La diagonal interna de la lectura dudosa 6?/55?.10 al final de I5 carece de los guiones de un separador y se excluye.

Se registran 98 barras. En 14 pares de vecinos hay una laguna o un interrogante. El análisis principal retiene los otros 84. Cuenta un grupo con al menos otro componente y terminación literal .76. Se distinguen 76 aislado, 76f, 76.76t y la posición interior en 755.76.75. V y D se conservan. Las filas siguientes son controles solapados.

| Selección | Solo después | Solo antes | Ambos | Ninguno | Total |
|---|---:|---:|---:|---:|---:|
| Principal | 73 | 0 | 1 | 10 | 84 |
| Sin I3 ni I5 | 57 | 0 | 1 | 10 | 68 |
| Sin vecinos con V o D | 57 | 0 | 1 | 6 | 64 |
| Admitiendo también .76t | 74 | 0 | 1 | 9 | 84 |

Así, 74/84 tienen compuesto a la derecha y 1/84 a la izquierda. El único doble es I13, `20.10.76 / 7.76`. Los 76 aislados dan tres a cada lado, incluido `76 / 76` en I7. Los diez casos sin terminación estricta se concentran en I6, I7, I9 e I13. R010 condicionaba el recuento al tamaño del grupo siguiente. Aquí se miran ambos lados sin exigir dos signos.

El recíproco falla. En I1, tras la primera barra se suceden `90.76 – 12.76` sin barra intermedia. I11 tiene compuestos y ninguna barra interna. Por tanto, encontrar .76 por sí solo no autoriza a insertar una barra. Son observaciones de un mismo texto, sujetas a las decisiones de su editor. No hay 84 autores independientes ni un contraste fotográfico nuevo.

## ¿Podemos suprimir 076 manteniendo el resto?

Se comparan tres grupos contiguos con vecinos completos. El central puede ser X simple o X.076. Se excluyen 000, 999 y 076 aislado. El control exploratorio de oportunidad cuenta los pares de vecinos que admiten las dos configuraciones aunque cambie X.

| Matriz | Centros simples | Centros X.076 | Marcos mixtos con cualquier base | Con la misma base |
|---|---:|---:|---:|---:|
| D1 | 5.479 | 318 | 26 | 0 |
| D2 | 5.712 | 311 | 28 | 0 |
| D1 sin líneas iniciales | 5.395 | 281 | 23 | 0 |
| D2 sin líneas iniciales | 5.625 | 273 | 25 | 0 |

Las exclusiones son I3, I5, T8, Gv3 y T2 donde existen. D1 no contiene T. Los contextos son escasos y los ceros no prueban obligatoriedad. Hay otra posibilidad, conservar 076 mientras cambia X. Fuera de las líneas iniciales quedan tres marcos por edición. Ninguno cruza familias en D1. En D2 solo lo hace `700 – X.076 – 022` entre Ia13 y Gb2. La comprobación en las pp. 58 y 74 lo debilita. En Gv2 el vecino derecho es **22.124**, en I13 es **22h**. No es otro paralelo literal. H/P/Q se cuentan juntos, al igual que G/K.

**Qué queda abierto.** La evidencia de orientación es sólida en la transcripción del Bastón. Para aislar el aporte propio de 076 falta observar el mismo portador entre los mismos vecinos con y sin ese componente o un equivalente externo que permita interpretar la oposición. No se extrapola la orientación a todas las tablillas.

## Reproducibilidad

- [Pares y programa](barras076.js) · [Detalle de las barras por línea](barras076.json). La lista de pares abrevia espacios y lagunas. Los totales de compuestos de las matrices son referencias separadas.
- [Búsqueda de marcos B31 y B33](marcosTres.js) · [Resultados A y C](marcosTres.json). Los identificadores son de cada matriz y se cuentan desde 1. D1 y D2 no se suman.
- Desde la raíz, ejecutar `node baston/barras076.js --verificar` y `node baston/marcosTres.js --verificar`. La comparación contra el impreso sigue siendo manual.
