# B553 · La regla del contorno fuera del Bastón

29 de diciembre de 2026 · [Regla fijada en B552](https://github.com/rodrigoioyz/RongoRongo/blob/ffc784401142bdb14c3c52b41140984cd704a8e3/cotejo/contornoI.md) · [Aplicación](contornoAHP.js) · [Datos](bandasAHP.json) · [Resultados](contornoAHP.json) · [Extracción](bandasAHP.ps1)

**Seis aciertos, tres errores y una figura sin lectura.** La predicción coincide con los cuatro dibujos de Tahua. Falla en Hv6 y en las dos figuras de Pv7, precisamente el paralelo que interesaba separar. Decir siempre 384 en estas diez posiciones también da seis aciertos. El número de posiciones por clase y la comparación de dos testimonios del mismo pasaje impiden darles el valor de diez pruebas independientes.

Se dejó fijo el límite de gris de 128 y el procedimiento 2. El nivel se cuenta desde arriba. Si la distancia lateral al borde a 0,25 de altura es al menos 0,54 veces la altura H, se pronostica 386. La mano de Pv7 G60 se refleja tomando la dirección negativa de x. Se conservan los dos casos de D1 en Pv7 aunque D2 solo tiene uno. Se usaron las copias digitales descritas al final, con las coordenadas en ellas, sin medir en los paneles de las fotografías.

| Sitio | Código D1 | Eje, vecino | y inicial, H | Distancia/H | Pronóstico | Límite de ventana en alguna fila |
|---|---|---|---|---:|---|---|
| Aa1 G63 | 384 | 1641, 1667 | 8, 30 | 14/30 | 384 | No |
| Aa1 G65 | 384 | 1698, 1729 | 7, 31 | 15/31 | 384 | No |
| Aa6 G53 | 386 | 1342, 1370 | 251, 35 | 20/35 | 386 | No |
| Aa6 G66 | 386 | 1734, 1761 | 251, 33 | 22/33 | 386 | No |
| Hv6 G18 | 384 | 332, 347 | 135, 19 | 12/19 | 386 | Sí |
| Hv10 G42 | 384 | 513, 527 | 238, 19 | — | Sin lectura | — |
| Pv7 G60 | 386 | 869, 855 | 146, 19 | 9/19 | 384 | No |
| Pv7 G62 | 386 | 895, 906 | 146, 18 | 2/18 | 384 | Sí |
| Pv11 G47 | 384 | 661, 672 | 241, 17 | 9/17 | 384 | Sí |
| Pv11 G53 | 384 | 748, 757 | 241, 17 | 6/17 | 384 | No |

## Un límite geométrico del método

El recorte termina dos píxeles antes del vecino. Su máximo posible es (D−2)/H. En Pv7 G62, Pv11 G47 y Pv11 G53 los máximos son 9/18, 9/17 y 7/17. **La medición nunca podría alcanzar el corte 0,54 en ninguno de esos tres sitios.** Dos aciertos y un error de la tabla corresponden a decisiones forzadas por la ventana. Que en Pv11 G53 la tinta no toque el tope no elimina esa restricción. En Pv7 G62 el resultado 2/18 es además inverosímil como borde de la mano, probablemente se siguió otro trazo. Se conserva tal como salió.

Al retirar esas tres posiciones, Hv10 sin medida y Hv6 cuyo contorno toca el límite, quedan las cuatro de A y Pv7 G60. Las primeras cuatro aciertan y la última falla. Es una revisión posterior. La calidad de la copia y la pieza coinciden demasiado para aislar su efecto. En Tahua, además, los códigos están separados por línea. No hay una prueba de generalización a otros grabadores.

| Umbral de gris | Aciertos a 0,25 H | Errores | Sin medida | Aciertos a 0,40 H |
|---|---:|---:|---:|---:|
| 96 | 4 | 2 | 4 | 3 |
| 128 | 6 | 3 | 1 | 5 |
| 160 | 6 | 4 | 0 | 5 |

En Aa6 G66 el cambio de 128 a 96 mueve la estimación de 22 a 14 píxeles. Aunque la regla detecte un rasgo en los dibujos más grandes, puede estar detectando la extensión de los propios dedos. Habría que ocultar la mano y anticipar la etiqueta por el brazo en contactos que tengan margen por ambos lados. Estos cálculos no identifican acciones en el recitado.

## Reproducción

Los datos de entrada se guardan como filas hexadecimales de intensidades. Se mantienen las filas 4–13 de B552 y solo se amplía la franja si falta alguna fila necesaria. Ejecutar `node cotejo/contornoAHP.js --verificar` desde la raíz. El módulo importado es el de B552 y el corte queda comprobado en el código.

Fuente de los tres calcos, T. S. Barthel, 1958, *Grundlagen zur Entzifferung der Osterinselschrift*. [Aa](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png), 2466 × 397. [Hv](https://commons.wikimedia.org/wiki/File:Barthel_Hv.png), copia PNG de 1000 × 314. [Pv](https://commons.wikimedia.org/wiki/File:Barthel_Pv.png), copia JPEG de 1000 × 262. Para volver a extraer las bandas en Windows con PowerShell 7.2 o posterior ejecutar `./cotejo/bandasAHP.ps1 Aa.png Hv.png Pv.jpg salida.json`. El script comprueba las tres huellas. Las vistas reducidas de H y P pueden cambiar de compresión al descargarse, por lo que se incluyen los valores usados en el cálculo. [Localización y salvedades sobre H y P](fotoEspacioP.md).
