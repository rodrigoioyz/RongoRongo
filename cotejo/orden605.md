# B614 · El cambio de lado se ve en el calco y también cambia la unión con 003

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

![Ab3, Ab5, Pr3, Qr3 y el paso de Hr3 a Hr4](espacio/orden605.png)

[Ampliar la lámina](espacio/orden605.png) · [Muestras con procedencia](muestras605.json) · [Programa de medición](orden605.ps1)

**No se están comparando dos dibujos idénticos en el orden contrario.** En Tahua el 605 a la izquierda de 007 está acompañado de 003. A la derecha de 007 hay otra figura, 600. En P y Q, 007 sigue directamente a 099 y a su derecha aparece 605 sin 003. En H el paso de una línea a otra coincide con la separación de 007 y 605, pero P y Q muestran el mismo orden dentro de un solo renglón.

Hay dos controles importantes. Primero, en Ab3, Ab5 y Qr3 el grupo anterior a 099 tiene 670 y 003. Por sí solo ese contexto no decide el lado de 605. Segundo, el orden de los componentes no depende de cómo se puntúe la unión. [Barthel, p. 45](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=3) separa el segundo 605s del siguiente 003 en Ab3, mientras la edición digital los agrupa. En ambos casos hay un 003 entre ese 605 y 007. La lectura más estricta es que se invierte el orden relativo de los números al omitir los otros componentes. Falta probar si se desplaza la misma unidad.

## Qué permiten ver los calcos

El programa busca la columna que tenga el valor mínimo más alto de canal rojo en el espacio entre los centros indicados. Una columna clara vertical permite distinguir los grupos en el recorte. No permite medir la profundidad o la fecha de los surcos.

| Línea | Intervalo | Columna x en la copia a 1000 píxeles | Mínimo de rojo |
|---|---|---:|---:|
| [Ab3](https://commons.wikimedia.org/wiki/File:Barthel_Ab.png) | Último 605 con 003 y 007 | 375 | 255 |
| [Ab5](https://commons.wikimedia.org/wiki/File:Barthel_Ab.png) | 605 con 003 y 007 | 422 | 255 |
| [Pr3](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) | 007 y 605 | 692 | 252 |
| [Qr3](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) | 007 y 605 | 910 | 252 |

En el [calco de H](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png) se muestran por separado las dos líneas. No se fabricó una franja blanca para este caso. La laguna en Q queda abierta. Véase el [impreso paralelo de H, P y Q](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=17).

Las coordenadas, alturas, escalas y huellas de los archivos de origen se conservan en el JSON. Con Windows y PowerShell 7 ejecutar `./cotejo/orden605.ps1` para obtener las 19 mediciones o añadir `-Destino nueva.png` para reproducir la lámina sin red. Calcos de T. S. Barthel, 1958, vía Wikimedia Commons. Recortes y composición de 2026 bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
