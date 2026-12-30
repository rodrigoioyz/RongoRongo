# B412 · ¿Cuánto aporta el orden de los siete tramos de Mamari?

29 de diciembre de 2026 · Control exploratorio adicional al [plan](plan.md) · [Código](kokore.js) · [Órdenes compatibles](kokore.json)

El [§21 revisado](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/README.md#L750) ubica las dos series Kokore entre las noches 5–10 y 19–23, ambas inclusive. Su comparación con seis cortes situados al azar entre 29 huecos da aproximadamente 0,7 % buscando en los 30 desplazamientos. Aquí se hace otra pregunta. **Si ya conocemos los tamaños de los tramos, ¿cuántas maneras de ordenarlos producen el mismo encaje?**

Se parte de la [regla C, apartado 8](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/review_checks.md), que da 3, 6, 4, 4, 5, 3, 5. Cada permutación distinta cuenta una vez. Se usan los seis cortes internos del [programa publicado](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/scripts/review_checks.py). Tras desplazar los cortes sobre 30 noches, se exige un corte justo antes y después de cada serie y ninguno en su interior. El cierre de la lista no se cuenta como séptimo corte.

| Qué queda fijo | Órdenes | Con algún desplazamiento válido | Con el desplazamiento observado +1 |
|---|---:|---:|---:|
| Solo las longitudes | 630 | 29 (4,60 %) | 4 |
| También el primer tramo de 3 y el último de 5 | 60 | 5 (8,33 %) | 1 |

En el orden observado solo sirve +1. Ese desplazamiento se eligió mirando la secuencia. La última columna describe su especificidad, sin valor de prueba previa. La comparación principal conserva la existencia de tramos de seis y cinco. Por eso responde a una pregunta más restringida que la de rochal. Ambas dejan sin modelar otras elecciones, incluida la regla de cómputo. Los porcentajes no expresan la probabilidad de que la lectura sea verdadera.

El lugar de 152 inmediatamente antes de la segunda serie seleccionada lo sitúa en Motohi por construcción. No corresponde sumar otra coincidencia independiente. La inversión del pez merece cotejo material separado. Esto acota el apoyo al orden del calendario y deja abierta la [lectura de las noches](../mamari/README.md) y la de [Hua](../mamari/desdeMotohi.md).

Verificación con `node cotejo/kokore.js --verificar`.
