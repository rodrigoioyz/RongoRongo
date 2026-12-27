# El mismo comienzo en entradas de dos, tres y cuatro grupos

**B102 · 27 de diciembre de 2026** · [Plan B101](planMismoInicio.md) · [Código](mismoInicio.js) · [Todos los emparejamientos](mismoInicio.json)

**La fórmula 090.076 – 071 ofrece el único ejemplo con las tres extensiones** en la selección amplia. El impreso marca V71 en los casos de I4 e I5. Lo que hace este ejemplo especialmente útil es que no obliga a comparar comienzos diferentes.

| Línea y campo de I.csv | Primeros dos campos | Resto hasta el siguiente inicio | Barra | Sigue |
|---|---|---|---|---|
| I4, 110 | 090.076 – 071 | Ningún campo adicional | No | 633.076 |
| I5, 3 | 090.076 – 071 | 295s | No | 090.076 |
| I5, 20 | 090.076 – 071 | 007 | No | 021:090.076 |
| I14, 74 | 090.076 – 071 | 600 | No | 053.076 |
| I5, 49 | 090.076 – 071 | 004f? – 004f? | Sí | 021:290.076 |
| I13, 108 | 090.076 – 071 | 076 suelto | No | 430.076? |

Hay dos figuras en la última posición de I5, campo inicial 49. En el facsímil de [Barthel, p. 72, segunda línea impresa](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) se imprimen dos veces 4 con duda y variante f. El texto extraído automáticamente que consultamos pierde una. En D1, G49 de Ia05, y D2, G48 de Ia7, hay tres ceros consecutivos después del 071. El CSV distingue las dos figuras del tercer elemento, la barra. Es la marca anterior a 021:290.076 que menciona el informe previo. El filtro estricto retira este caso y el de I13. Los casos de I5 campos 3 y 20 y de I4 campo 110 también se leen en la p. 71.

Que se distingan dos figuras no resuelve si ambas representan exactamente la misma clase de signo. Dos perfiles de la misma familia pueden tener funciones distintas. Tampoco hallamos un ejemplo de 090.076 – 071 seguido de un solo 004f seguro con el que compararlos.

## Qué queda del contraste de longitud al igualar el comienzo

Se quitaron las 20 entradas de un grupo y las cuatro con una barra interior. Se contrastaron entradas de dos grupos con otras de tres o más que comparten los dos primeros campos completos. La referencia exacta de B100 ahora mantiene el número de marcas por fórmula, en vez de fijarlo por línea.

| Muestra | Entradas consideradas | Comienzos diferentes | En ambas longitudes | Barras en dos grupos | Barras en tres o más | Comienzos informativos |
|---|---:|---:|---:|---:|---:|---:|
| Literal amplia | 475 | 408 | 7 | 0/7 | 2/22 | 2 |
| Numérica amplia | 475 | 397 | 8 | 0/8 | 2/23 | 2 |
| Literal estricta | 293 | 257 | 5 | 0/5 | 0/14 | 0 |
| Numérica estricta | 293 | 254 | 5 | 0/5 | 0/14 | 0 |

Entre las fórmulas compartidas, solo 090.076 – 071 y 430.076 – 006 tienen una marca en alguna versión. Para la primera hay una entrada corta entre seis y para la segunda una entre cuatro. Si la única marca de cada familia pudiera ocupar cualquier posición de su familia, la probabilidad de que ninguna quede en la corta es (5/6) × (3/4) = **0,625**. Se obtiene lo mismo al incluir la marca discrepante de I10. La muestra estricta no ofrece ninguna marca para decidir. El valor 1 devuelto por el cálculo en ese caso representa una distribución sin variación.

**Lo que esto cambia.** La diferencia general de B100 existe en esta transcripción. No hay base para afirmar que sea la longitud por sí misma la que hace al escriba omitir una marca. Al mantener X e Y solo dos familias permiten ponerlo a prueba. La mayoría de los comienzos de entradas de dos grupos nunca se observan también en una larga.

## Relación con 048 y 280

Para ninguno de los seis pares de B85 aparece la misma pareja inicial sin Z, incluso al quitar las letras. Esto incluye los dos 048 y el 280 doble de I8. El ejemplo de 090.076 – 071 es un control de construcción. No autoriza a suprimir las parejas de los otros pasajes ni a traducirlas como un plural. En I4, tras el comienzo corto, y en I14, tras 048 – 048, sigue 633.076. También cambian los dos primeros campos y la continuación de 633.076.

Ejecutar `node baston/mismoInicio.js I.csv --verificar`. Se usan el CSV y el inventario completo de B99. El contraste de los tres ceros de I5 se hizo después de identificar esta familia y usa también las matrices de B81.