# B716 · El cambio de f en dos signos contiguos

[Plan B712](plan.md) · [Antecedente B655](../familiaF/paralelos.md) · [Programa](vecinas.cjs) · [Detalle](sitiosF.tsv) · [Resumen](vecinas.tsv)

**Solo Gr7 frente a Kv4 ofrece dos cambios contiguos de f en el mismo sentido.** Es el episodio ya conocido de 522f y 050f. La pregunta nueva era si esa proximidad se repetía al recorrer los tramos máximos de las 91 parejas y si superaba lo esperable por la cantidad de cambios de cada tramo.

De las 725 posiciones alineadas de los 86 tramos de [B714](red.md), 556 mantienen las mismas letras una vez retirada f. Se encuentran cinco discrepancias con f solo en el primer texto y una con f solo en el segundo. Las de B/G y B/K reutilizan Bv9#26.1. Son comparaciones, sin pretensión de independencia.

| Selección | Tramos | Posiciones comparables | Cambios de f | Vecindades comparables | Pares de cambios en el mismo sentido |
|---|---:|---:|---:|---:|---:|
| Todos | 86 | 556 | 6 | 388 | 1 |
| Mismos límites internos en todo el tramo | 68 | 403 | 3 | 271 | 0 |
| Excluyendo la pareja G/K | 77 | 453 | 4 | 294 | 0 |
| Excluyendo G y K por completo | 72 | 413 | 1 | 259 | 0 |

En el único tramo con dos cambios hay 15 lugares comparables y 14 pares contiguos entre 105 pares de lugares posibles. Al situar al azar sus dos cambios entre las 15 posiciones, la probabilidad condicional de vecindad es 14/105. Es también la esperanza del número de pares en todo el conjunto, ya que los demás tramos no pueden producir un par. El caso ya era conocido al formular la pregunta. Esta proporción es descriptiva y no aporta una segunda confirmación.

El tramo Gr7#1.1 contra Kv4#4.1 pierde la concordancia de límites en 019–069 y 002–450. Los dos signos de interés sí aparecen como campos separados en ambos. La exclusión estricta afecta al pasaje entero. Que se pierda la única ocasión de observar dos cambios no es evidencia de que los cambios se eviten.

## Cálculo

Cada posición lleva + o − según dónde figure f, punto si hay igualdad y x si las demás letras difieren. Las posiciones con x interrumpen la vecindad. Se mantienen los lugares comparables y las cantidades de cada estado por tramo. Con n lugares, a adyacencias comparables y k cambios de una dirección, la media de pares de esa dirección bajo permutación uniforme es a·k·(k−1)/(n·(n−1)) si n supera uno, y cero en otro caso. Las medias se suman por dirección. Queda abierta la distinción entre costumbre gráfica y función lingüística.

Ejecutar `node brechas/vecinas.cjs DATOS --verificar` con las [entradas de B710](../signo028/metodo.md).
