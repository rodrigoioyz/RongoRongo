# B447 · El número de figuras y el tipo de barra

29 de diciembre de 2026 · [Plan](planDoble.md) · [Código](inventarioDoble.js) · [Concordancia completa](inventarioDoble.json)

**La diferencia mejor localizada es estructural.** Cuando una barra se une directamente por la derecha a un 200 sin otro 200 contiguo, se registra 001. Cuando se une a exactamente dos 200, se registra 011. Pero en ese segundo caso también sigue siempre un 002 en las matrices numéricas. Falta un ejemplo en el que cambie solo una de estas dos condiciones.

## Contar oportunidades

El programa toma rachas máximas. Tres figuras consecutivas son una racha de tres y no dos pares. No se salta un signo dudoso ni se cruza de línea. El criterio de «unido» exige que la barra y el último 200 pertenezcan al mismo grupo. No exige que formen el grupo completo. Se conservan los demás componentes en el archivo de resultados.

| Fuente | Líneas | 200 sin otro 200 contiguo | De ellos con 001 / 011 unido a la derecha | Rachas de dos | De ellas con 001 / 011 unido a la derecha | Rachas de tres o más |
|---|---:|---:|---:|---:|---:|---:|
| Con letras, estricta | 244 | 228 | 14 / 0 | 10 | 0 / 2 | 5 |
| D1 | 244 | 238 | 15 / 0 | 10 | 0 / 2 | 6 |
| D2 | 338 | 262 | 14 / 0 | 12 | 0 / 3 | 5 |

Las fuentes se solapan. Los totales de las filas no se suman. El tercer lugar de D2 es el remo V, cuya independencia está en cuestión. Hay numerosas fórmulas repetidas en H, P y Q. No procede calcular una confianza a partir de 17 decisiones supuestamente independientes.

## Qué desmiente una regla general

- **La duplicación no obliga a escribir 011.** Ocho de las diez parejas de D1 carecen de esa barra. Ca9 #27 termina en 205. Pr6 #43 y Hr7 #12 dan el par sin barra antes de 091. También hay pares formados por dos grupos sueltos. El [índice de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf) consigna además 200.200.10f.55b en Sb5, cuyo primer componente lleva duda en el archivo con letras.
- **La unión importa.** Aa2 tiene 200 – 011 – 200, con tres grupos separados. En esa misma pieza, en Aa5, la barra del compuesto está a la derecha de los dos 200. No corresponde reducir los dos casos a un mismo orden.
- **El signo siguiente también importa.** En D1 y D2 ninguna de las barras unidas inmediatamente a un 200 no repetido va seguida de 002 como componente inmediato. En las parejas con barra se da en todos los casos. El grupo al final de Gr8 se registra como 002.076? en la transcripción con letras. La regla estricta aparta ese grupo entero para el recuento del siguiente componente. D1 conserva 002 y un componente no identificado. D2 termina en 002.

## Coordenadas del compuesto

| Testigo | Con letras | D1 | D2 |
|---|---|---|---|
| Tahua | Aa5 #39 | Aa5 #39 | Aa5 #36 |
| Pequeña Santiago | Gr8 #38 | Gr8 #38 | Ga8 #27 |
| Remo de Honolulu | Fuera del archivo | Fuera de D1 | Va1 #2 |

El número después de # es ordinal dentro de la edición. El hecho observado es la conservación de **200.200.011 – 002…**. El contraste por sí solo no distingue una convención para escribir un par, una fórmula fija ni un nombre.

Se usan [las matrices generales](../experimentos/Prueba_anatomia.js) con valor absoluto y las fuentes [tablets.json e I.csv](README.md). En la versión con letras, 0, 999 y grupos que no siguen la sintaxis estricta limitan los tramos. Se excluye el asterisco editorial de fin de línea. Las cifras no son una lista de ocurrencias validadas mediante fotografías.

Comprobación con `node cotejo/inventarioDoble.js DATOS --verificar`. Las huellas de los archivos se comprueban antes de contar.
