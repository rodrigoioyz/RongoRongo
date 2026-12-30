# B467 · La quinta barra de la lista en H y P

29 de diciembre de 2026 · [La serie ya identificada en B61](../baston/listaHP.md) · [Perfiles y programa](barrasCierre.js) · [Resultados](barrasCierre.json)

**Pv10 #46 tiene un interior claro continuo en el calco de Barthel. El inventario de Davletshin clasifica el lugar como rayado.** El primer dato concuerda con 001.010 en la matriz. La discrepancia impide emplear este caso como demostración de que el escriba sustituía libremente 011 por 001 dentro de la ligadura.

## Por qué importa para Aa5

[Horley, 2012, p. 255 y fig. 9](https://journals.openedition.org/jso/pdf/6695#page=14) identifica una lista delimitada por 11.10 y compara una entrada de Hv9 con Pv10 y Berlín. [B61](../baston/listaHP.md) ya situó los siete comienzos y la variante de P. [B436](soportesOnce.md) documentó que los trece 011.010 de H y P proceden de estas dos versiones. No se vuelven a contar aquí como evidencia. La prueba nueva examina el trazo de **los catorce lugares** frente a la clasificación del [apéndice de Davletshin, p. 135, *Hatched Staff*](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/522/385#page=40), que incluye expresamente Hv9:39 y Pv10:46.

## Qué se midió

Se localizaron las barras por posición en los calcos de [H, verso](https://commons.wikimedia.org/wiki/File:Barthel_Hv.png) y [P, verso](https://commons.wikimedia.org/wiki/File:Barthel_Pv.png). En las copias de 1000 píxeles de ancho la altura es 314 en H y 262 en P. Se examinó la longitud máxima de píxeles claros consecutivos en el eje vertical, dejando fuera tres píxeles de cada extremo del recorte. Un píxel claro tiene canal rojo mayor o igual al umbral. No es una estimación en milímetros.

| Entrada | G de Hv9 | x en H | Interior claro a 192 | G de Pv10 | x en P | Interior claro a 192 |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 17 | 241 | 5/16 | 29 | 518 | 2/14 |
| 2 | 22 | 316 | 3/16 | 32 | 560 | 1/14 |
| 3 | 30 | 405 | 4/16 | 39 | 631 | 2/14 |
| 4 | 33 | 441 | 2/16 | 42 | 660 | 2/14 |
| **5** | **39** | **516** | **4/16** | **46** | **716** | **14/14** |
| 6 | 48 | 668 | 4/16 | 52 | 799 | 2/14 |
| 7 | 51 | 702 | 4/16 | 55 | 830 | 2/14 |

En P, y=220–233, el eje x=716 conserva los 14 píxeles claros con umbrales 128, 160 y 192. En H, y=214–229, el eje x=516 deja como máximo cuatro consecutivos con los mismos umbrales. Los otros doce ejes no superan cinco. Las columnas contiguas de P a 192 solo dan 4 y 0 en el quinto lugar. La barra es estrecha y el eje se eligió visualmente. A dos píxeles ya puede medirse el fondo. Esos cinco perfiles por figura proceden del mismo dibujo.

La [fotografía pública de P](https://commons.wikimedia.org/wiki/File:Rongorongo_P-v_Great_St_Petersburg.jpg) presenta una trama y contraste insuficientes en la reproducción consultada. No se decide qué lectura paleográfica del objeto es correcta. Tampoco se supone que dos copias de la lista deban pronunciarse igual.

## Consecuencia

En H y P la combinación marca posiciones sucesivas que encuadran contenidos variables. En Aa5 solo hay un 011.010 exacto en toda la línea con recitado. La función de ordenar entradas no demuestra *henua*, *haka-papa* ni una genealogía. El desacuerdo de Pv10 hace especialmente importante [el control oral de Ab8](espejoCierre.md), que no necesita aceptar una alternancia en la madera de P.

Ejecutar `node cotejo/barrasCierre.js DATOS --verificar` con tablets.json en DATOS. El programa conserva los canales rojos de cinco columnas, de x−2 a x+2, del y inicial al final incluidos y en hexadecimal. Permite comprobar la medición sin redistribuir las imágenes. Las huellas identifican las copias consultadas. Una nueva reducción del PNG original puede producir perfiles diferentes.
