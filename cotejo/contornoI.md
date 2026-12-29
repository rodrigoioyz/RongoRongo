# B552 · Cuánto sobresale el contorno junto a la mano

29 de diciembre de 2026 · [Diez localizaciones del calco](mismaLineaI.md) · [Programa](contornoI.js) · [Resultados](contornoI.json) · [Niveles de gris](bandasAnchasI.json) · [Extracción](bandasAnchasI.ps1)

**En el dibujo del Bastón, el borde superior permite separar las diez etiquetas con una regla ajustada a estos diez casos.** La separación es inferior al efecto potencial de un píxel por figura. Además, esta franja puede incluir parte de la propia mano con la que se definió el número de catálogo. Hace falta comprobar la regla fuera de I antes de atribuirle utilidad.

## Medir sin marcar el extremo del dedo

En el [calco de Barthel, 1958](https://commons.wikimedia.org/wiki/File:Barthel_I.png) se tomó como origen el centro horizontal de la cabeza y el límite superior de la persona de B551. H es la altura. Se muestreó el lado del brazo al 25 % y 40 % de H desde arriba, redondeando la fila al entero más próximo. En cada nivel se obtuvo el píxel oscuro más a la derecha y se tomó la mediana de tres filas contiguas. La distancia horizontal se divide por H. Así se mide la proyección en una franja fija, distinta de la punta más saliente en cualquier fila de B551. La zona superior puede pasar por la palma o los dedos y la inferior por el brazo.

Se conserva la secuencia de ajustes. Los tres procedimientos usan los mismos datos y se ensayaron tres límites de oscuridad del canal rojo, donde 0 es negro. Se leen píxeles a partir de dos unidades del eje y hasta dos antes del vecino.

- **0.** Recorte adicional a 0,56 H. A 128, los cinco 386 tocan el tope de la ventana en alguna fila. El tope limita la magnitud que se buscaba medir.
- **1.** Ventana completa y píxeles conectados por lado o esquina al punto oscuro más próximo a (0,40 H, 0,40 H). En I2 G61, a 128, sigue el borde interior. Cambia de 11 a 16 píxeles al pasar a 160.
- **2.** Para incluir los dos bordes incluso si se desconectan, se parte de todos los puntos oscuros entre 0,25 H y 0,55 H en la fila de 0,40 H. Se sigue su conectividad dentro de las filas 4 a 13. En I2 G61 el límite derecho aún puede recortar el borde. Los puntos no usan el campo de la punta de B551.

| Estimación final con límite 128 | Contorno a 0,25 H | Contorno a 0,40 H |
|---|---:|---:|
| 384 · I2 G48, G83, G100, I4 G55, I14 G44 | 13, 13, 12, 14, 13 px | 11, 11, 11, 13, 11 px |
| 386 · I2 G61, I4 G86, I14 G3, G14, G19 | 16, 15, 16, 15, 17 px | 13, 11, 13, 13, 13 px |

A un cuarto de altura, el máximo de 384 es 0,520 H y el mínimo de 386 es 0,556 H. Se eligió después el corte **0,54**. Por debajo se pronostica 384 y desde ese valor 386. Por ejemplo, en I14 G44, mover de 13 a 14 píxeles lleva la razón de 0,52 a 0,56. A 0,40 H hasta el orden cambia en I4. El alcance de la mano y la inclinación del antebrazo son variables distintas.

| Casos que coinciden con el catálogo de los diez usados en el ajuste | Gris < 96 | Gris < 128 | Gris < 160 |
|---|---:|---:|---:|
| Recorte a 0,56 H | 8 | 9 | 10 |
| Conexión desde un punto | 9 | 9 | 10 |
| Conexión desde los dos bordes | 10 | 10 | 10 |
| Control inferior a 0,40 H, los tres métodos | 5 | 5 | 5 |

## Prueba fijada para otras piezas

Mantener el procedimiento 2, límite 128, nivel 0,25, corte 0,54 y control a 0,40. Aplicarlo a los cuatro casos sin pez de Aa1 y Aa6 de B549 y a las seis localizaciones dibujadas de H y P de B546, reflejando horizontalmente la de mano izquierda al extraer sus valores. Ajustar la cantidad de filas disponibles para cubrir desde una por encima de la banda superior hasta una por debajo de la inferior si el tamaño cambia. Mostrar 96 y 160 solo como sensibilidad. Conservar cada ausencia de lectura y cada recorte, sin cambiar el corte para mejorar la respuesta. Las ubicaciones se conocen previamente y proceden de un mismo editor. Son otras piezas y siguen sin ser observaciones independientes de la clasificación original.

Ejecutar `node cotejo/contornoI.js --verificar`. Para extraer los niveles de gris con PowerShell 7.2 o posterior en Windows, ejecutar `./cotejo/bandasAnchasI.ps1 Barthel_I.png bandas.json`. Cada par hexadecimal guarda la intensidad de un píxel. En las copias de consulta la compresión y el tamaño importan.
