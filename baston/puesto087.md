# Primero o segundo en la serie y posición de 087

**B238–B239 · 28 de diciembre de 2026** · [Preguntas](planPuesto087.md) · [Programa](puesto087.js) · [Todas las posiciones](puesto087.json)

## B238 · El orden dentro de cada sección marcada

En [B234](vecino087.md) se separaron los lugares con y sin barra inmediatamente a la izquierda. Ahora se cuenta **desde la barra anterior**. Se conservan las marcas concordantes de [B70](conciliarBarras.md) y se repite con los dos inventarios por separado. Por inicio amplio se entiende un grupo legible con 076 después de algún otro componente. El criterio estrecho exige además que 076 sea el último. No se supone que el resultado equivalga a una oración.

| Lugar en I.csv | Barra de partida | Entre la barra y el compuesto de 021 y 090 | Orden amplio / estrecho en el tramo | Continuación |
|---|---:|---|---:|---|
| I4 #82 | 78 | 090.076 – 070 – 600 | 2 / 2 | 087 – 291 |
| I5 #23 | 19 | 090.076 – 071 – 007 | 2 / 2 | 087 – 224 |
| I6 #53 | 50 | 755.076.075 – 150 | 2 / 1 | 087 – 755 |
| I8 #76 | 75 | Ningún grupo | 1 / 1 | 607 – 755.076.075 – 607 |
| I13 #11 | 10 | Ningún grupo | 1 / 1 | 021h – 020.010 – 069 |

En el CSV los tres lugares con 087 tienen **exactamente un comienzo amplio** interpuesto. El resultado se mantiene con cualquiera de los tres inventarios de marcas. En D2 los cinco tramos anteriores desde el cero correspondiente vuelven a dar 1, 1, 1, 0, 0. No se trató cualquier cero como barra. La marca se documenta con los vecinos de la fuente literal y se compara la secuencia de las matrices. Aplicando el criterio estrecho a D2 también cambia I5, porque allí se agrupan 090.076.071. Los tres grupos en la tabla no forman tres tríos idénticos.

En I4 e I5 se yuxtaponen dos comienzos con 090.076. En el segundo se añade 021 y el siguiente pasa de 070 o 071 a 087. También cambia el último grupo. I6 impide exigir una repetición de 090.076 como condición previa. Además, en la [transcripción de Barthel, pp. 71–72](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81) la extracción de I6 deja una duda entre 21 y 90. [I13, p. 74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84) presenta la variante V de 090. Los dos puntos de la [convención de Barthel, p. 42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=52) indican una disposición vertical. Su orden tipográfico no determina la pronunciación.

En I8 hay un desacuerdo relevante al final. El impreso da una barra tras el segundo 607 en #80 y el CSV una laguna. No afecta a la marca anterior #75. Los dos 607 rodean el grupo 755.076.075. En I6 ese mismo grupo precede al de 021. Se puede ensayar el intercambio de orden sin suponer que estas dos líneas digan lo mismo.

## B239 · 087 puede ocupar más de un puesto

Los siete 087 autónomos del CSV se reparten así. Se usa Y para el grupo inmediato a un comienzo y Z para el siguiente, aunque la entrada pueda ser más larga.

| Lugar | Inicio | Y | Z | Observación |
|---|---|---|---|---|
| I2 #55 | 205.076 | 087 | 633 | Le sigue 567.076. |
| I3 #65 | 090.076 | 087 | 499 | Termina en barra. |
| I4 #60 | 090.076 | 020.010 | 087 | Siguen 529a y tres 005. Hay otro 090.076 inmediatamente antes del elegido. |
| I4 #83 | 021:090.076 | 087 | 291 | Sigue 090.076. |
| I5 #24 | 021:090.076 | 087 | 224 | D2 une 224 con 222. |
| I6 #54 | 021:090.076 | 087 | 755 | Sigue 404.076. |
| I8 #119 | 045.076 | 600 | 087 | El 076 siguiente es dudoso. |

**Cinco de siete** siguen inmediatamente al inicio. En los cinco, tras 087 aparece otro grupo antes del cierre o comienzo que marca el CSV. Dos ocupan un tercer lugar, sin que ambos sean finales. No es necesario añadir 021 para que 087 siga a un compuesto de 076. En I1 #57 la propia figura es la base de 087.076 – 011 – 099. En I4 #116 se añade 078 en 090.076 – 087.078 – 090.076. Son formas compuestas y no se suman a las autónomas. El [índice de Barthel, entradas 87 y 88](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=33) no coincide en todos los lugares con las matrices y exige una auditoría separada.

La posición más frecuente es compatible con un primer componente de contenido tras el inicio. No identifica verbo, nombre, persona, partícula ni valor fonético. El uso de 087.076 en I1 excluye tratar la base como un separador exclusivo. La hipótesis de posición y la de repetición local siguen confundidas en las tres líneas de interés.

Ejecutar `node baston/puesto087.js I.csv tablets.json --verificar` desde la raíz. Usa [la conciliación publicada](conciliarBarras.json) y los mismos dos archivos externos que B236. En la salida, *nX* y *nXfinal* son cantidades anteriores, *dist* cuenta campos desde el último comienzo amplio. *prox* señala el siguiente inicio posible, incluso dudoso. El bloque de matrices deja las divisiones numéricas originales.
