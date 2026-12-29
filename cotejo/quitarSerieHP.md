# B475 · Dos contrastes de 010 que sobreviven a las letras de variante

29 de diciembre de 2026 · [Plan](planSerieHP.md) · [Programa](quitarSerieHP.js) · [Comparaciones](quitarSerieHP.json)

Se buscaron en cada matriz todos los grupos de al menos dos componentes que contienen 010. Se retiró solo ese componente por turno, manteniendo el resto del grupo y exigiendo el mismo vecino anterior y posterior completos en otra posición. No se unen líneas ni se superponen los dos tríos. Como control más permisivo se retiene solo el último componente del grupo izquierdo y el primero del derecho. No cuentan 000 ni 999 en la parte exigida. Un hueco de inicio o fin de línea no vale como vecino.

| Matriz | Casos con ambos bordes inmediatos legibles | Con dos vecinos completos | Con alguna pareja por grupos | Con alguna por componentes |
|---|---:|---:|---:|---:|
| D1 | 245 | 245 | 7 | 14 |
| D2 | 257 | 253 | 6 | 17 |
| D1, solo 011.010 | 11 | 11 | 0 | 0 |
| D2, solo 011.010 | 14 | 14 | 0 | 0 |

Las columnas de parejas son recuentos de posiciones con 010 que tienen al menos una alternativa. En el JSON se registran las dos coordenadas y su relación, dentro de línea, entre líneas del mismo objeto o entre objetos. Las cantidades aquí elegibles no son el inventario completo de la fórmula. El filtrado elimina bordes y daños de ambos lados.

## El caso exterior de Ua2

El inventario sin exigir vecinos figura en `onceConBordes`. D1 conserva 14 grupos 011.010. Caen del contraste Hv9 G39 y Pv10 G52 y G55 por un vecino dañado. D2 conserva 15 y pierde uno por estar en el primer grupo de Ua2. **En U, D2 comienza esa línea con 011.010 – 600.000 – 001.** No hay vecino anterior dentro de la línea y la continuación está parcialmente perdida. D1 no incluye U. No hay fundamento para restaurar el componente ausente ni para sumar U como copia de la lista. La primera figura de la continuación tampoco coincide con ninguna de las siete entradas de H.

## Control de grafía

Se volvieron a leer las siete parejas estrictas de D1 en [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Solo se eliminan ceros iniciales y la marca final de línea. Se conservan letras y puntuación de los grupos.

| Con 010 en D1 | Sin 010 | Por qué se acepta o se aparta |
|---|---|---|
| Ca6 #24 | Ca8 #5 | **008.078.711 – 040(.010) – 040** |
| Er9 #27 | Ra5 #29 | **755 – 050(.010) – 005** |
| Hr1 #4 | Ra5 #29 | 755a frente a 755 |
| Pv1 #10 | Qv2 #35 | Cambian 144f/b, 005/005j y 200/200j |
| Ab6 #69 | Cb13 #29 | 005j frente a 005 |
| Ca4 #18 | Sb1 #7 | Se retira 010f |
| Sa3 #25 | Ev4 #30 | La base restante es 001 frente a 001V |

La coincidencia de los números de la última fila **no** sirve para extender a 001 la lectura de 011. D2 aporta controles editoriales, no otra lectura con las mismas letras. Allí el grupo anterior de Ca6 queda repartido de otro modo y el paralelo estricto pasa a Ca7. En el contexto de 050 hay una incógnita en el vecino derecho. Las dos parejas tipográficas de D1 no se presentan como variantes certificadas en la madera.

**Consecuencia.** Hay lugares en que la presencia de 010 se puede aislar. No se encontró ese contraste con 011, ni siquiera al relajar los vecinos. Esto impide atribuir al componente una traducción por resta de dos fórmulas conocidas. Ni siquiera un trío coincidente garantiza que las frases tengan el mismo significado.

Ejecutar `node cotejo/quitarSerieHP.js DATOS --verificar`. Véanse los [datos necesarios](serieHP.md#reproducción). El JSON enumera los controles que encontraron pareja y además conserva los casos elegibles de 001.010 y 011.010 sin pareja.