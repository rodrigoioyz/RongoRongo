# Dos comienzos que intercambian su lugar entre I6 e I8

**B250 · 28 de diciembre de 2026** · [Criterio de la búsqueda](planBarra087.md) · [Programa](cruce755.js) · [Todas las comparaciones](cruce755.json)

Se retiran los seguidores del criterio de coincidencia. Se buscan dos comienzos legibles distintos, el primero inmediatamente después de barra y el segundo dentro del mismo tramo. Se permite 076 en posición interna tras otra base. Entre los dos no puede intervenir otra entrada, una duda o una barra. Para localizar el par no se exige conocer el cierre de la segunda entrada.

En **53 pares** aptos tras marca común solo hay una pareja de lugares con los mismos dos comienzos en orden opuesto. Los demás grupos se revelan después de la búsqueda. El orden se había observado antes de fijar el contraste, como consta en [B247](planBarra087.md).

| Línea | Primer comienzo | Lo que sigue | Segundo comienzo | Lo que sigue | Límite posterior |
|---|---|---|---|---|---|
| I6 #51–55 | 755.076.075 | 150 | 021:090.076 | **087 – 755** | 404.076 |
| I8 #76–79 | 021:090.076 | **607** | 755.076.075 | 607 | Barra en Barthel, laguna en el CSV |

En I6 **755** es la primera base de la primera entrada y el último grupo de la segunda. En I8 se repite **607** tras ambos comienzos. Eso ofrece una explicación alternativa a una sustitución directa de 087 por 607. Puede cambiar la construcción completa y con ella la extensión de lo que sigue al comienzo. En I13 el primer grupo tras el compuesto es un 021h reducido. La repetición allí es de la base inicial 021, con otra disposición. No hay en I13 una segunda pareja como la de I8.

## Hasta dónde llega la simetría

- En las dos matrices se conservan los dos comienzos, con el orden interno de 021 y 090 intercambiado. El detalle se localiza en D1 Ia06 #51 y Ia08 #76, en D2 Ia6 #48 e Ia4 #75. La matriz D2 no prueba por sí sola que los ceros sean barras.
- Solo **39 de las 53** parejas permiten cerrar también la segunda entrada con las marcas comunes. Entre esas 39 la inversión desaparece, pues falta el cierre de I8. Con las barras del impreso son 54 pares, 41 cerrados y una inversión. La [inspección de B71](controlBarrasI.md) encontró solo un punto en el dibujo de I8 #80. Por eso no se rellena la laguna.
- Si se exige que 076 sea estrictamente final, desaparece 755.076.075 como comienzo y no queda inversión en los 51 pares tras marca compartida. Si se admiten además los pares interiores, hay 34 comparaciones invertidas entre 276 pares de grupos literales. Las inversiones en general no son exclusivas de este pasaje.
- En I4 e I5 la salida del buscador contiene la misma pareja en el mismo orden, 090.076 seguido por 021:090.076. Los dos primeros seguidores difieren entre 070 – 600 y 071 – 007. El segundo comienzo mantiene 087 y cambia el último grupo.

**Lectura provisional.** La posición de 087 parece depender de la fórmula en la que entra 021:090.076. Solo hay una inversión de estos dos inicios y coincide con otro cambio de línea. No demuestra que la barra haga cambiar una palabra ni que exista una construcción gramatical de inversión.

## Control de edición que queda fijado para B251

La regularidad de longitud de [B249](barrasPares.md) puede deberse a que un catálogo divida una figura compuesta en varios grupos. Se parte de los lugares seleccionados por el análisis principal de B249. Se recupera cada comienzo por alineación de la línea completa con D1 y D2 y se descarta si su posición no es forzosa en todas las alineaciones de máxima coincidencia de grupos numéricos. La marca anterior tiene que conservarse como cero en el lugar previsto. En el interior se exige un vecino anterior legible. Se mide de nuevo la extensión en cada edición y se mantienen solo bloques con ambas posiciones. Se da aparte el resultado que exige las mismas posiciones en ambas ediciones. No se eligen casos por la longitud que arroje D2.

Ejecutar `node baston/cruce755.js I.csv tablets.json --verificar` desde la raíz. Todos los resultados se calculan también sin letras de variante. El lugar de la primera columna es el campo de I.csv.
