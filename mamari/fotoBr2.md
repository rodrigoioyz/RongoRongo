# R125 · Las cuatro aves de Br2 en la fotografía histórica

[Plan R124](planAlas.md) · [Alineación de Br2](marcoBr2.md) · [Fotografía entera](https://commons.wikimedia.org/wiki/File:Rongorongo_B-r_Aruku-Kurenga.jpg) · [Calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_Br.png)

**Las cuatro aves tienen dos prolongaciones laterales que apuntan hacia abajo.** En la recitación las posiciones primera y tercera incluyen *rere* y las otras dos no. La altura de los extremos respecto a la cabeza y el número de prolongaciones visibles no separan los dos pares.

| 1 · G8 | 2 · G12 | 3 · G17 | 4 · G21 |
|---|---|---|---|
| ![G8](Br2-G8.png) | ![G12](Br2-G12.png) | ![G17](Br2-G17.png) | ![G21](Br2-G21.png) |
| W9 con *rere* | W14 sin *rere* | W19 con *rere* | W24 sin *rere* |

Fotografía del Museo del Trocadero, publicada en Chauvet (1935), vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rongorongo_B-r_Aruku-Kurenga.jpg). Recortes y giro de 180° del proyecto RongoRongo. Los cuatro archivos PNG se distribuyen bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Se conserva la escala en píxeles y no se han redibujado líneas.

## Registro del cotejo

El recto se ve con el extremo estrecho a la derecha. La segunda línea desde abajo se recorre desde ese extremo hacia la izquierda. Al girarla se reconocen en orden el óvalo con trazos de 059f, el ave, el grupo variable y 430. El espacio entre los contornos, en particular donde se juntan con el cuerpo, es menos nítido en la foto que en el dibujo.

| Grupo | Esquina superior izquierda en el JPG original (x, y) | Calco | Fotografía | Observación |
|---|---|---|---|---|
| G8 | 2721, 1059 | Dos extremos bajos | Dos bajos, menor seguridad | Una franja clara afecta la parte superior. Se distinguen los arcos inferiores. |
| G12 | 2311, 1075 | Dos extremos bajos | Dos bajos | A la derecha del recorte aparece parte del signo siguiente. |
| G17 | 1954, 1113 | Dos extremos bajos | Dos bajos | La conexión con el hombro se pierde parcialmente. |
| G21 | 1584, 1125 | Dos extremos bajos | Dos bajos | Se distinguen los dos lados del cuerpo. |

Las coordenadas parten de cero. Cada rectángulo mide 208 × 170 píxeles antes del giro. El criterio compara los extremos de las dos curvas exteriores que flanquean el cuerpo. No cuenta las dos pequeñas puntas centrales ni clasifica la prolongación superior del perfil de la cabeza como una tercera ala. La posición baja es una descripción de la silueta. Identificar el apéndice anatómicamente como ala sigue siendo una interpretación.

Si se retiran G8 y G17 por sus discontinuidades, solo quedan casos sin *rere* y la prueba deja de tener contraste. Incluso aceptando los cuatro, un rasgo constante no permite predecir la alternancia. Tampoco permite descartar que una misma figura evoque la idea de movimiento de forma opcional. Los cuatro ejemplos provienen de una misma serie y se conocía la respuesta oral. El calco y la fotografía documentan las mismas incisiones.

## Reproducción

Descargar la [versión de 3504 × 1440](https://upload.wikimedia.org/wikipedia/commons/9/98/Rongorongo_B-r_Aruku-Kurenga.jpg) y ejecutar en Windows con PowerShell el [extractor](extraerBr2.ps1). Verifica el SHA-256 del archivo de entrada y guarda las cuatro ventanas junto al programa.

```powershell
.\mamari\extraerBr2.ps1 -Foto .\Rongorongo_B-r_Aruku-Kurenga.jpg
```

El resultado no proporciona una regla para trasladar a Tahua. Queda por cotejar allí si la misma postura también se presenta en los pasajes sin *rere*.
