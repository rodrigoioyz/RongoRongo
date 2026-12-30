# B545 · Gran Santiago · ¿Se puede ubicar la mano en Hv6 sin usarla como referencia?

29 de diciembre de 2026 · [Programa](registroHv6.js) · [Resultados](registroHv6.json) · [Perfiles de intensidad](perfilesHv6.json) · [Extracción](perfilesHv6.ps1)

**La ubicación es demasiado inestable para medir el espacio que rodea los dedos.** En la fotografía histórica el centro estimado varía 23 píxeles al cambiar la franja o el filtro. Ese desplazamiento es comparable al ancho de la persona sentada en esta escala. El orificio de Hv8 y la curvatura de los renglones sirven para escoger una zona de búsqueda. No resuelven la posición de la mano dentro de ella.

## Tres fuentes

| Perfil | Fuente | Tamaño analizado | Centro vertical de la franja y semialto, en píxeles |
|---|---|---|---|
| T | [Calco publicado por Barthel, 1958](https://commons.wikimedia.org/wiki/File:Barthel_Hv.png) | 1000 × 314 | 144 ± 7 |
| H, H1, H2 | [Copia sin retoque](https://commons.wikimedia.org/wiki/File:Rongorongo_H-v_Great_Santiago_(unretouched).jpg) atribuida a Chauvet, 1935 | 1414 × 418 | 248 ± 8, 245 ± 7, 251 ± 7 |
| G | [Grabado de Thomson, 1891](https://commons.wikimedia.org/wiki/File:Rongorongo_H-v_Great_Santiago.jpg) | 816 × 256 | 132 ± 6 |

G significa aquí grabado y pertenece a la misma tablilla H. La ficha de Chauvet identifica la cara, pero no certifica el procedimiento usado para obtener la toma. La [figura del Museo Fonck](https://commons.wikimedia.org/wiki/File:Tableta_Parlante_madera_Colecci%C3%B3n_Rapa_Nui_Museo_Fonck_01.jpg) se excluye por ser una réplica. [Davletshin, 2017, p. 71](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=12) refiere las dificultades para conseguir buenas fotografías de H y el uso de las imágenes de un molde en su propio estudio.

## Procedimiento

La orientación de Hv6 requiere girar mentalmente 180° la fotografía. Se conservaron sus coordenadas originales, con el origen arriba a la izquierda. Puede inspeccionarse la zona x=790, y=222, ancho=205, alto=51. El centro propuesto en el calco de 1000 se fijó en x=336 después de examinarlo. Las posiciones 314–358 se excluyen de la correlación. Se comparan las columnas 252–313 y 359–420 por separado. El filtro de media móvil utiliza hasta ocho columnas vecinas fuera de cada ventana, de modo que los extremos pueden incorporar parte de los signos contiguos. La figura central queda fuera también del filtro.

1. Sumar los valores del canal rojo a cada altura de la franja para obtener una suma por columna. Restar la media móvil centrada de radio 4 u 8 en el calco. En la foto se multiplica el radio por 1,25 y en el grabado por 0,8, redondeando al entero más próximo.
2. Para cada columna j del calco se consulta en la otra imagen x − k(j − 336), interpolando linealmente entre dos columnas adyacentes. El signo menos invierte el sentido. Se recorren centros enteros x entre 870 y 960 en la foto y 496 y 554 en el grabado. La escala k varía de 1,07 a 1,49 en la foto y de 0,68 a 0,94 en el grabado, en pasos de 0,01. Los límites se eligieron a la vista de las fuentes.
3. Calcular la correlación de Pearson en cada lado y promediar los dos coeficientes. Maximizar el valor absoluto de esa media, admitiendo que los surcos puedan verse claros u oscuros. Conservar además la mejor alternativa a 12 píxeles o más de la posición elegida. Se registra por separado el óptimo de cada lado. La exclusión solo afecta al calco. La deriva de la escala puede llevar columnas de la foto de la figura al ajuste.

## Resultado

| Franja | Radio 4, centro y correlación media | Radio 8, centro y correlación media |
|---|---|---|
| Grabado | 510 · +0,439 | 517 · +0,491 |
| Foto H | 905 · +0,393 | 911 · −0,357 |
| Foto H1 | 906 · −0,383 | 900 · −0,336 |
| Foto H2 | 923 · −0,372 | 912 · −0,387 |

Con H y radio 4, la mejor alternativa cae 30 píxeles más allá, en 935, con +0,350. La polaridad se invierte al modificar el radio. En el grabado los dos lados ajustados por separado señalan 518 y 523 con radio 4 y 517 y 522 con radio 8. El grabado sirve para comparar el método con otra representación histórica. No establece la forma original de los dedos. Estos coeficientes son máximos exploratorios entre muchos ajustes, sin interpretación como probabilidades.

## Reproducción

Ejecutar `node cotejo/registroHv6.js --verificar` desde la raíz del repositorio. Las sumas de intensidad se conservan en JSON para que el ajuste sea independiente del visor. [La extracción](perfilesHv6.ps1) usa PowerShell y System.Drawing en Windows, comprueba por SHA-256 las tres copias concretas y escribe las sumas a la salida estándar. La foto coincide con [la copia archivada del proyecto](../mamari/Rongorongo_H-v_Great_Santiago_unretouched.jpg). Los materiales T y G fueron servidos por el buscador en JPEG. Descargar de nuevo la versión completa o usar otra compresión puede cambiar sus huellas, en especial en el calco, cuyo original digital mide 1418 × 445.
