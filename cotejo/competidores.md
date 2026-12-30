# B422 · Una palabra cerca de dos figuras no cuenta dos veces

29 de diciembre de 2026 · [Plan](planHenua.md) · [Programa](competidores.js) · [Reparto y coordenadas](competidores.json)

¿Qué queda de la relación con *henua* si impedimos que dos candidatos reclamen la misma expresión? Se consideraron los nueve números que [Barthel asoció a esa palabra](../baston/henuaTresCentros.md), 001, 011, 013, 015, 050, 101, 105, 164 y 165. Se añadieron 110 y 200 por la pregunta sobre las sustituciones.

En cada una de las 83 líneas se proyecta cada grupo a la [voz corregida](../baston/notasRecitado.md) como en [B416](posicion.md). Para cada segmento oral se reúnen todos los grupos proyectados a distancia de uno o menos. Se excluye ese segmento si alguno de ellos contiene 0 o 999, o si los grupos aportan más de una aparición de los números seleccionados, aunque el número se repita. La consulta admite componentes en cualquier lugar. Es un filtro de atribución, sin inferir que los demás números sean irrelevantes.

| De los 358 segmentos con *henua* | D1 | D2 |
|---|---:|---:|
| Alguna laguna o marca excluida en el margen | 34 | 31 |
| Dos candidatos o más, sin lagunas | 47 | 44 |
| Un solo candidato | 175 | 171 |
| Ningún candidato | 102 | 112 |

## Resultados de las ventanas con un solo candidato

El denominador es el número de **segmentos orales elegibles**, incluidos los que no dicen *henua*. No son cantidades de tallas diferentes. La columna de la derecha es el subconjunto con la expresión completa de dos palabras.

| Candidato | Con *henua* en D1 | Con *henua* en D2 | Solo *te henua*, D1 / D2 |
|---|---:|---:|---:|
| 001 simple | 66/292 | 62/290 | 22 / 20 |
| 001 inicial en compuesto | 25/137 | 28/139 | 3 / 3 |
| 001 no inicial | 35/158 | 35/154 | 8 / 9 |
| 011 simple | 9/31 | 9/27 | 1 / 1 |
| 050 simple | 12/59 | 11/55 | 5 / 4 |
| 013 simple | 1/7 | 0/7 | 0 / 0 |
| 013 con o sin acompañante | 3/11 | 3/12 | 1 / 1 |
| 110 con o sin acompañante | Sin margen exclusivo | Sin margen exclusivo | Sin casos |
| 200 simple | 0/31 | 0/33 | 0 / 0 |
| 200 con o sin acompañante | 7/132 | 5/130 | 0 / 0 |

Las filas de 013 y 200 con o sin acompañante incluyen la fila simple. La referencia descriptiva, tomando la tasa de *henua* en segmentos sin candidatos ni lagunas de cada misma línea, da 13,12 y 18,14 encuentros esperados para 001 simple. Para 200 con o sin acompañante da 4,90 y 4,75. La distancia entre 001 y 200 persiste al comparar grupos simples. Las líneas con series repetidas aportan varias oportunidades, de modo que no se calculan probabilidades tratando segmentos como independientes.

## Casos que cambian la lectura

- **013.** En Br5, W4 está al alcance de 013 y 001. No se asigna a ninguno. En Er4, W13 queda solo con 013 en D1 y fuera del margen en D2. En Bv3 y Cb2, las atribuciones que se conservan en ambas ediciones corresponden a compuestos. El tercer acierto de D2 es otra frase ante el mismo grupo de Cb2. Véanse [los problemas del impreso](../baston/margenHenua.md).
- **110.** Solo 010.110 en Ev6 entra en estas líneas. Con distancia cero, la proyección proporcional le asignaría W8, donde aparece *henua*. Al admitir un paso, W7 también queda cerca de 013, W8 y W9 de 200. El [paralelo de las dos aves](../baston/margenHenua.md) favorece en cambio situar W8 frente a V13, entre ambos grupos repetidos. Esto ilustra por qué una coincidencia puntual no puede establecer la lectura de 110.
- **200.** Todos los encuentros exclusivos con *henua* corresponden a compuestos. Ninguna de esas expresiones se limita a *te henua*. La falta de coincidencias en grupos simples no prueba que jamás pudieran compartir un sentido, pero debilita la propuesta de trasladar directamente el valor de 001 a 200.

Al cambiar el margen a cero o dos se altera qué casos son exclusivos. Los tres márgenes se conservan en el JSON. En la tabla interna, *solo* cuenta segmentos con una única aparición candidata, *con* los que contienen la palabra, *exactos* la expresión entera y *aportes* la referencia por línea. El campo *simples* da aciertos, oportunidades y expresiones enteras.

Verificación desde la raíz con `node cotejo/competidores.js --verificar`.
