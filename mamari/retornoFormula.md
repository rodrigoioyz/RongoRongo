# R108 · De las expresiones de Metoro a las cuatro inscripciones sin recitado

[Plan de R107](busquedaFormula.md) · [Código](retornoFormula.js) · [Resultados y competidores](retornoFormula.json)

El modelo de Tahua y Mamari recupera el pasaje en cada una de las cuatro piezas. Se le dio por separado la sucesión de cinco segmentos de B y la de E, esta última en el orden gráfico establecido en [R099](orden059.md). Se conocían las tablillas y la longitud buscada. No se exigió que el primer signo fuera 004 ni que hubiera un ave.

| Pieza | Secuencias distintas D1 / D2 | Puesto desde B en D1 / D2 | Puesto desde E en D1 / D2 | Inicio por componente D1 / D2 |
|---|---:|---:|---:|---|
| G | 568 / 559 | 1 / 1 | 1 / 1 | Gr2, 28 / Ga2, 28 |
| K | 176 / 166 | 1 / 1 | 1 / 1 | Kr3, 10 / Ka3, 10 |
| H | 1 298 / 1 376 | 1 / 1 | 1 / 1 | Hv12, 46 / Hb12, 46 |
| R | 317 / 321 | 1 / 1 | 1 / 1 | Ra5, 13 / Rb6, 11 |

Ningún primer lugar queda empatado dentro de su tablilla. Se compararon ventanas de cinco componentes contiguos legibles en la misma línea, contando una vez cada cadena numérica. Se tomó el valor absoluto del código, sin conservar orientación ni uniones. Se aprendió el exceso de R105 a ±1 para todos los signos y se sumó el mayor exceso positivo de cada segmento, con cero para ausencias. El programa verifica que los pesos de los seis signos de interés coincidan con R105.

La versión de K obtiene menos puntos que la de G, tanto desde B como desde E. Al buscar en K, el modelo no tenía que elegir entre ambas versiones. Por eso hace falta una búsqueda conjunta que incluya las demás piezas sin voz. Las dos consultas proceden de un solo recitador. Las dos matrices comparten fuentes.

## Qué sucede si se separa el 004 simple

Se excluyeron Bv12 y Ev6 y se retiró después una pieza adicional por turno. La tabla muestra el primer término y el puesto de *ihe* entre los índices con posibilidad de coincidir en líneas con 004 simple. El índice numérico resuelve empates. Los grupos mayores se calcularon por separado.

| Otra pieza retirada | Ejemplos simples D1 / D2 | Primera palabra D1 / D2 | Posición de *ihe* D1 / D2 |
|---|---:|---|---:|
| Ninguna | 77 / 84 | hokohuki / hokohuki | 2 / 2 |
| A | 35 / 39 | hokohuki / hokohuki | 269 / 9 |
| B | 62 / 67 | hokohuki / hokohuki | 2 / 2 |
| C | 59 / 65 | ihe / ihe | 1 / 1 |
| E | 75 / 81 | hokohuki / hokohuki | 2 / 2 |

La ventaja de *hokohuki* sobre *ihe* persiste al separar los grupos compuestos, pero depende de Mamari. La posición de *ihe* cae al retirar Tahua. En compuestos sin exclusión adicional encabezan *hokohuki* en D1 y el índice 36 en D2. No hay fundamento para imponer una palabra a todos los 004 simples.

## Control siguiente

Reunir todas las piezas salvo A, B, C y E sin seleccionar las cuatro que contienen la fórmula. Clasificar juntas todas las cadenas distintas de cinco componentes. Comparar las dos consultas con todos los puestos, con los tres centrales y con los dos extremos. Informar los empates y el mejor competidor ajeno a las dos grafías conocidas. El objetivo es comprobar si el modelo distingue la variante de K cuando puede elegir la de G.
