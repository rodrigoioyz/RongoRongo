# ¿Un solo vecino permite anticipar 090 o 095 en otra pieza?

**B192 · 28 de diciembre de 2026** · [Criterios](planHakaua.md) · [Programa](vecinosHakaua.js) · [Cada predicción y sus votos por objeto](vecinosHakaua.json)

El resultado cambia cuando las tres tablillas paralelas dejan de servir de ejemplo unas para las otras. **El vecino derecho no acierta ningún 090 fuera del Bastón al mantener H, P y Q juntas.** Acierta varios 095. La falta de comparables domina el resultado.

Se apartan las cinco líneas de [B173](contextosNoventa.md). Para cada 090 o 095 que constituye por sí solo un grupo numérico se oculta la pieza completa, incluidas ambas caras. Se busca el mismo grupo íntegro a un lado fijo en las demás piezas. Cada pieza aporta como máximo un voto por número, aun cuando la secuencia se repita. Gana el número con más votos. Si el vecino es ilegible, falta, no se repite o hay empate, se deja sin clasificar. I nunca da votos. Se conservan los extremos de línea en el denominador. Las letras no están en las matrices.

| Matriz y lado | Fuera de I, por pieza | Fuera de I, HPQ juntas | Solo 090, HPQ juntas | Solo 095, HPQ juntas | I como prueba aparte, HPQ juntas |
|---|---:|---:|---:|---:|---:|
| D1 izquierda | 15 / 2 / 50 | 8 / 4 / 55 | 3 / 3 / 25 | 5 / 1 / 30 | 0 / 2 / 38 |
| D1 derecha | 15 / 5 / 47 | 10 / 5 / 52 | 0 / 4 / 27 | 10 / 1 / 25 | 2 / 1 / 37 |
| D2 izquierda | 14 / 4 / 52 | 4 / 4 / 62 | 0 / 2 / 33 | 4 / 2 / 29 | 5 / 1 / 34 |
| D2 derecha | 14 / 8 / 48 | 9 / 8 / 53 | 0 / 6 / 29 | 9 / 2 / 24 | 8 / 1 / 31 |

Cada celda da **aciertos / errores / sin clasificar**. Al reunir HPQ se les retira juntas cuando se evalúa una de ellas, y cuentan como un solo voto por número al evaluar las demás. Se conserva cada lugar a evaluar. No se presuponen ejemplos estadísticamente independientes.

En Aa8, 001 por la izquierda lleva a predecir 095 y se observa 090 en las dos matrices. En el Bastón, con 38 casos de la familia 090 y solo dos de 095, una regla que siempre contestara 090 acertaría 38 de 40 y tampoco reconocería un solo 095. Los ocho aciertos de D2 por la derecha están todos en la clase abundante.

El [paralelo con 066](continuacionHPQ.md) es una observación sobre un grupo **compuesto**. Este control sobre formas **libres** no da base para generalizarlo ni para traducir una de ellas por descarte.
