# Dos maneras de continuar 002 en la tablilla T

**B17 · 26 de diciembre de 2026** · [Plan de B15, segundo contraste](tahua.md#dos-comprobaciones-fijadas-a-partir-de-los-pasajes-ya-vistos) · [Código](orden522.js) · [Inventario de grupos](orden522.json) · [Barthel, p. 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90)

**El patrón completo de I4 y Aa3 no se reproduce en una tercera pieza.** La parte final de la búsqueda, sin embargo, trae dos tramos de la misma tablilla. Al leer un grupo más en T6 aparece 430, que era precisamente el grupo unido a 076 en T8.

| Línea de Honolulu | Antes | Grupo unido a 076 | Grupo suelto | Continuación |
|---|---|---|---|---|
| T6 · D2 Tb6 g11–14 | 002 | **535.076** | **430** | 700 |
| T8 · D2 Tb4 g2–5 | 002 | **430.076** | **530** | 020 |

La p. 80 confirma las dos sucesiones. En T6 el salto de renglón tipográfico después de 535.076 pertenece todavía a la misma línea tallada. El 076 permanece en el segundo grupo de la terna. Su compañero cambia. **430 se conserva literalmente, 535 y 530 no.** La comparación depende de la familia amplia de [Davletshin, nota 3](https://doi.org/10.4000/jso.6658). Las continuaciones 700 y 020 impiden prolongar la equivalencia como si toda la frase se invirtiera.

### Qué produjo la búsqueda sin Tahua ni el Bastón

X es un 522 suelto, Y un 002 suelto y Z un grupo que empieza por 530–539. Se permitieron cero o un grupo legible entre vecinos, sin cruzar cortes ni 076 aislado. D1 contiene 214 líneas fuera de ambas piezas y D2 contiene 308 entradas de línea o bloque. T solo está en D2.

| Patrón | D1 | D2 |
|---|---:|---:|
| X / Y / Z por separado | 61 / 219 / 12 | 61 / 232 / 17 |
| X Y | 5 | 4 |
| Y X | 1 | 1 |
| Y Z | 0 | 2 |
| Z Y | 0 | 0 |
| X Y Z | 0 | 0 |
| Z Y X | 0 | 0 |

La diferencia de X Y en H se debe a la división de Hr8 g20–22 en 522 – 002 – 053 frente a Ha8 g20–21, 522 – 002.053. Los otros casos de X Y están en G, E y dos líneas de S. El cero para la terna no implica que el signo perdido justo antes de 002 en T8 fuera distinto de 522. No permite restaurarlo.

**Alcance de la comprobación.** La pareja original de T8 ya se conocía. La consulta devuelve un término nuevo de comparación en T6. El desacuerdo de 023 tras 079 que se comprobó en [B16](anterior076.md) ya estaba advertido en [B07](inicios530.md) y no afecta a estas ternas.

### Prueba fijada para el intercambio

Buscar todas las ventanas consecutivas P – A.076 – B con P y B grupos de un solo componente legible, A una sola base, ninguno de los tres igual a 076 y A distinto de B. Contar pares de ventanas P – B.076 – A con el mismo P, primero con los códigos exactos y después agrupando solo 530–539 en las posiciones A y B. No agrupar P, no permitir que A y B se vuelvan iguales. Separar los pares de la misma pieza de los que cruzan piezas. Contar las parejas de lugares una sola vez. Informar de todas las piezas distintas de T y del resultado de exigir que el grupo posterior a la terna se conserve. Es un intercambio entre dos grupos contiguos, diferente de intercambiar dos inicios que ya llevan 076 como en B07. Una coincidencia que depende de ampliar la familia no prueba que los miembros sean alógrafos.

Reproducción con `node baston/orden522.js --verificar`.
