# Medidas fijadas para las ocho siluetas de Ev7

**B216 · 28 de diciembre de 2026** · [Pregunta en B210](planVoces.md) · [Contexto de la foto](cotejoFlancos.md)

Se han inspeccionado las formas y se conoce el reparto de [B198](vozFlancos.md). Este paso congela las ventanas y la medida antes de calcular las similitudes. No es una selección a ciegas. El objetivo es probar la predicción muy concreta de que los cuatro 092 emparejados con *takaure* se parecen entre sí más que a los demás 092. No se usa el resultado para volver a alinear palabras.

[Reproducción histórica de Keiti](https://upload.wikimedia.org/wikipedia/commons/b/b4/Rongorongo_E-v_Keiti.jpg) de Stéphen-Chauvet, [ficha](https://commons.wikimedia.org/wiki/File:Rongorongo_E-v_Keiti.jpg). Para disponer de los ocho 092 en una sola vista se usa la copia JPEG de consulta de 1000 × 358 px, SHA-256 `ccc6c1bdc63203a947b09d989388aa4520e518057476bee200f64b98cfb7db33`. Los rellenos claros se realizaron en la fuente histórica. No se interpretan como medidas del surco.

Cada fila da G en dirección del recitado de D2, x, y, ancho y alto. El origen es la esquina superior izquierda. G10 se guarda solo como contraste de otra forma. En la fotografía G21 es especialmente incierto por la mancha clara a la derecha, que también afecta G19. Registrar ambos por separado.

```
9 771 86 20 36
10 755 83 19 35
11 736 81 19 36
13 705 80 20 38
19 581 76 21 35
21 552 80 15 29
23 516 71 22 38
25 480 67 21 39
27 447 67 21 39
```

Se mide la fracción de píxeles claros en una retícula de 8 columnas por 14 filas, asignando el centro de cada píxel a una celda. Usar la media de los canales RGB y un umbral principal de 130 sobre 255. Similitud por coseno de los vectores de 112 fracciones. El contraste principal es la media entre los seis pares internos de los cuatro *takaure* (G9, 21, 25 y 27) menos la media de los 16 pares cruzados con los otros cuatro 092. Calcular las 70 elecciones sin reposición e informar los empates. Medir también qué etiqueta tiene el vecino más parecido de cada 092.

Controles con umbrales 100 y 160, ampliación y reducción de un píxel en todo el borde y retirada sucesiva de cada ejemplo. Registrar además la distancia en x y comprobar si la cercanía física acompaña a la semejanza. Conservar los resultados adversos. Estos ocho casos ya se utilizaron para plantear la hipótesis. No se deducirá una probabilidad de lectura ni se generalizará a otras piezas.
