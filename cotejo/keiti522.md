# B588 · Keiti da una contraprueba para la altura del arco

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

![Los grupos de Ev4 y Ev8 situados por los vecinos repetidos](espacio/keitiPares.png)

El [cotejo de los dos huecos](flancos522.md) permite observar dos cuerpos en aspa con cabezas diferentes, ambos asociados a *e ariki*. Las imágenes son recortes de los calcos de Barthel. No son dos testimonios de lectores diferentes.

## Prueba fuera de Mamari

Se comparó el caso de [Cb13 G7](lamina522.md) con Er4 G37, donde vuelve a aparecer *ariki puo haú* en W51 junto a un 526y, también [comentado por Valério, nota 22](https://academic.oup.com/book/58672/chapter/485388496). En Mamari la distancia vertical entre la punta del arco y los pies es la menor de las cinco medidas. En Keiti la figura asociada a la misma expresión tiene la **mayor** distancia proporcional de las cinco siguientes. La referencia es la altura local del dibujo.

| Línea y grupo en el archivo | Forma | Dirección del arco | Distancia / altura, píxeles | Fracción |
|---|---|---|---|---:|
| Ev2 G3 | 522f | Derecha | 19/28 | 67,9 % |
| Ev4 G33 | 522f | Derecha | 17/26 | 65,4 % |
| Ev8 G19 | 522f | Derecha | 17/29 | 58,6 % |
| Ev4 G20 | 522fy | Izquierda | 18/27 | 66,7 % |
| Er4 G37 | 526y | Izquierda | 20/28 | 71,4 % |

En Ev la numeración de la tabla va en sentido del archivo T. Ev4 G33 y Ev8 G19 equivalen a G10 y G23 respectivamente en el sentido del recitado. El 099 de la lámina es Ev8 G14, G28 en sentido del recitado. No lleva arco y no se incluye en la medición.

La medición mantiene el umbral de rojo menor que 128. Se cambió de lado para las dos formas orientadas a la izquierda. Se limitaron las bandas a la cabeza para no confundir la punta con el brazo. El cambio de forma y dirección, la elección de bandas a mano y la posible diferencia de estilo entre los dibujos impiden tratarlo como réplica exacta. **Una punta baja no es una condición general de la mención del tocado.** Dentro de 522f queda una sola ampliación verbal de este tipo en Cb13. El dato no demuestra una regla de rango.

## Reproducción

Calcos de T. S. Barthel (1958), [Er](https://commons.wikimedia.org/wiki/File:Barthel_Er.png) y [Ev](https://commons.wikimedia.org/wiki/File:Barthel_Ev.png). Lámina con recortes de Ev4 (664, 113, 84, 34) y Ev8 (251, 262, 66, 34), ampliados seis veces, con anotaciones de 2026, bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Mediciones](keiti522.ps1) y [programa de la lámina](keitiPares.ps1) probados con PowerShell 7 en Windows. Usar los calcos de 985 × 333 y 936 × 298.

```powershell
./cotejo/keiti522.ps1 Barthel_Er.png Barthel_Ev.png
./cotejo/keitiPares.ps1 Barthel_Ev.png salida.png
```
