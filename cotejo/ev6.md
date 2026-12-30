# B411 · Un V13 sin ambigüedad de posición en Ev6

29 de diciembre de 2026 · [Plan](plan.md) · [Código](ev6.js) · [Correspondencia completa](ev6.json) · [Detalle fotográfico anterior](../baston/Ev6-013.png)

Se cotejaron los 39 grupos de [rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) con las 38 [cajas de rochal](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/data/boxes/Ev.json) y sus [mediciones](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/registration_score.csv). El V13 de [Barthel, p. 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66) queda en la misma posición en las dos alineaciones óptimas. Las etiquetas numéricas de ambos archivos omiten la V en este lugar. El dato de variante viene del [cotejo del impreso](../baston/variantes13.md).

| Grupo normalizado | Archivo de 39 grupos, desde 1 | Caja de 38, desde 0 | Grupo desde el otro extremo, desde 1 | Intersección sobre unión de las dos cajas |
|---|---:|---:|---:|---:|
| 200.022 | 32 | 30 | 8 | 0,764 |
| 010.110 | 33 | 31 | 7 | 0,727 |
| 400.065 | 34 | 32 | 6 | 0,877 |
| 013 | 35 | 33 | 5 | 0,778 |
| 400.065 | 36 | 34 | 4 | 0,829 |

## Dónde cambia la cuenta

Se quitaron solo los ceros iniciales y el asterisco final de línea, conservando letras y dudas. Insertar, retirar o cambiar un grupo cuesta una unidad. El coste mínimo es uno. Los grupos 16 y 17 son ambos 004.004, frente a una sola caja 15. Se puede omitir cualquiera de los dos. En el [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_Ev.png) se aprecia una pareja de trazos dentados unidos por arriba en esa zona (fila 6, aproximadamente x 338–356 de 936). Esto favorece contar allí una pareja. El calco por sí solo no resuelve la historia de esa duplicación. En los dos caminos la cuenta desde el otro extremo es idéntica para los cinco grupos de interés.

## Qué permite sostener

Hay un signo simple entre dos compuestos iguales. Cerca aparecen 200 al inicio de otro compuesto y 110 al final de otro. **En esta línea los tres ocupan posiciones diferentes.** Ninguno sustituye al otro entre las dos figuras. Llevar esas tres formas a una sola columna de nombres o de atributos perdería esa distinción. El reparto de papeles en [H y Q](../baston/crucesCopias.md) debe probarse por separado.

Los cinco rectángulos figuran como editados. Su coincidencia con el registro automático mide localización, no la identificación de todas las tallas de Ev6. La revisión completa de etiquetas de rochal corresponde a Ev4. El orden inverso facilita cotejar con [el recitado](../baston/margenHenua.md) sin presuponer una palabra por grupo.

Verificación con `node cotejo/ev6.js DATOS --verificar`.
