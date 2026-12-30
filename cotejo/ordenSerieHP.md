# B472 · Emparejar las entradas sin ver las siete marcas

29 de diciembre de 2026 · [Plan B471](planSerieHP.md) · [Programa](ordenSerieHP.js) · [Matrices y permutaciones](ordenSerieHP.json)

**El orden conservado es el único que obtiene la puntuación máxima en las dos matrices.** El parecido entre H y P se mantiene después de borrar los siete encabezamientos completos, incluido el de la quinta posición que cambia de número en P. Esto respalda la correspondencia de las entradas. No identifica su tema.

## Prueba

Se toman los cortes ya registrados en [B61](../baston/listaHP.json). Dentro de cada entrada se despliegan los componentes en orden y se conserva la repetición. Cada par H–P recibe la longitud de la subsecuencia común más larga. Un componente solo puede utilizarse una vez. Los valores 000 y 999 nunca puntúan. No se da crédito por posibles equivalencias como 790 y 730. Se puntúan todas las permutaciones de las entradas de P manteniendo H fija.

| Comprobación | D1 | D2 |
|---|---:|---:|
| Componentes en común en orden, por entrada | 2, 3, 2, 2, 1, 1, 0 | 2, 3, 2, 2, 2, 1, 3 |
| Total en el orden recibido | 11 | 15 |
| Mejor orden alternativo | 10 | 14 |
| Órdenes que alcanzan el máximo | 1 de 5.040 | 1 de 5.040 |
| Órdenes máximos al quitar la séptima entrada | 1 de 720 | 1 de 720 |

Se retira además cada posición por turno, a ambos lados. En las siete exclusiones el orden restante sigue siendo el único máximo en ambas ediciones. En D1 la séptima de P está perdida y su posición se obtiene por descarte. No es una lectura del fragmento dañado.

## Qué pares se confunden

La cuarta de H puntúa **dos** tanto frente a la cuarta de P, por 017 y 019, como frente a la sexta, por 048 y 017. La sexta de H solo puntúa frente a la sexta de P, por 048. Por eso intercambiarlas en D2 cuesta un solo punto. También hay un 048 de la segunda de H que coincide con la sexta de P. Las demás coincidencias positivas de D2 están en la diagonal.

No corresponde interpretar 1/5.040 como probabilidad de que una traducción sea correcta. Los límites proceden de textos ya reconocidos como paralelos. El resultado cuantifica la aportación de su interior, sin evaluar otras delimitaciones ni la identidad de los referentes. Los números después de la última marca se toman hasta el límite publicado en B61.

Ejecutar `node cotejo/ordenSerieHP.js --verificar` desde la raíz. En el JSON, `forzar` conserva el máximo cuando se prohíbe el emparejamiento original de cada entrada. El cero en `retirar` indica la lista completa.
