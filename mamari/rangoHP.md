# R073 · Una sustitución extensa y otra que se repite

[Criterio](marco180.md) · [Programa](rangoHP.js) · [Todas las parejas](rangoHP.json)

**El intercambio 309/464 destaca por la longitud del contexto. El par 084/056 destaca por repetirse en lugares distintos.** Se midieron por separado estas dos propiedades. Para localizar sustituciones se aplicó el mínimo de dos signos a cada lado de Davletshin (2017, p. 70) a los componentes numéricos.

## Longitud del pasaje de 144

| Medida | D1 | D2 |
|---|---:|---:|
| Pares de posiciones de H y P con centros distintos | 50 | 55 |
| Marcos distintos de cuatro vecinos | 48 | 51 |
| Suma de vecinos coincidentes en 309/464 | 15 | 15 |
| Pares con suma mayor | 1 | 4 |
| Pares con igual suma, incluido este | 1 | 2 |
| Longitud del lado más corto en 309/464 | 7 | 5 |
| Pares con el lado más corto superior | 1 | 3 |
| Empates en esta última medida, incluido este | 1 | 3 |

La alternancia queda segunda por suma en D1 y empatada en el quinto lugar en D2. En ambas ediciones la supera la alternancia 307/607 en Hr3 y Pr3. Los puestos se refieren a esta búsqueda, sin saltar lagunas ni cambiar de línea. No expresan una probabilidad de equivalencia semántica.

## Una pareja que reaparece

Entre todos los pares de números de H y P, solo **084 en H y 056 en P** está en dos marcos distintos que pasan los controles en ambas matrices. Se exigió igualdad de los límites de grupo de la ventana, incluidos los dos bordes, y que no hubiera un tercer centro legible para el mismo marco en H y P. El programa agrupa los números sin dirección. La dirección que muestra la tabla se leyó después de la búsqueda.

| Lugar | Izquierda | H | P | Derecha | Matrices |
|---|---|---|---|---|---|
| Hr1 y Pr1, posición 27 en ambas | 306 003 | 084 | 056 | 004 280 | D1 y D2 |
| Hv4 posición 40 y Pv6 posición 38 | 200 451 | 084 | 056 | 034 700 | D1 y D2 |
| Ha1 posición 61 y Pa1 posición 53 | 009 244 | 084 | 056 | 204 074 | Solo D2 bajo el criterio estricto |

Los índices son de componente dentro de la línea, desde uno. Se han normalizado las variantes y la orientación de 700. El resultado no convierte estos números en sinónimos. H y P contienen material emparentado y las dos ediciones usan en parte las mismas fuentes.

## Pruebas R074

Sin contar los tres marcos de la tabla como confirmaciones, comprobar si la preferencia H = 084 y P = 056 permite predecir otros lugares.

1. Retirar completas las líneas de descubrimiento Hr1, Pr1, Hv4 y Pv6 y sus equivalentes de D2. En cada tablilla contar todos los 056 y 084 restantes. Comparar la predicción por tablilla con elegir siempre el más frecuente en la muestra restante. Informar de los dos sentidos incluso si hay una excepción.
2. En esas líneas restantes emparejar H y P con un componente legible idéntico a cada lado, sin condicionar el centro de destino. Para cada aparición de 084 en H, predecir 056 en P. En sentido inverso partir de 056 en P y predecir 084 en H. Exigir un solo destino por marco y contar las ambigüedades. Ninguna coincidencia con una misma fuente y destino se contará como dos pasajes independientes.
3. Comprobar en Q y en las demás piezas los tres marcos exactos de la tabla, incluidos los resultados fuera de la pareja. La predicción para el centro es pertenencia al conjunto {056, 084}. Q se separa por su parentesco textual.
4. Cotejar los dibujos de los casos iniciales y de cualquier excepción relevante. Un sesgo de frecuencia o una convención editorial puede imitar una regla de sustitución.
