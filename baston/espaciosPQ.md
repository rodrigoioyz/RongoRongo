# El espacio a cada lado de 13 en los dibujos de P y Q

**B361 · 28 de diciembre de 2026** · [Extracción](espaciosPQ.ps1) · [Perfiles y huellas](espaciosPQ.json) · [Medición](espaciosPQ.js) · [Identificación de los grupos](repeticiones13.md)

**En el dibujo de Q, 13 queda más cerca de 551d que de 15b. En P la diferencia es de una columna o desaparece.** Solo el primero ofrece una asimetría clara. La cercanía en Q es compatible con agrupar 13 con lo anterior. P deja esa decisión abierta. Los dos dibujos corresponden a versiones relacionadas del mismo pasaje.

## Cómo se midió

Se localizaron a mano las figuras de los calcos de Thomas S. Barthel (1958) mediante las transcripciones de [Pr5](https://richardsproat.com/ror/matches/Pr05_Qr05.html) y [Qr5](https://richardsproat.com/ror/matches/Qr05_Hr05.html). G cuenta grupos desde uno en [la edición con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Las letras se conservan en los rótulos. La medición es exploratoria y se eligieron como controles las otras figuras que ocupan ese lugar en la misma parte de la lista.

| Copia de consulta | Tamaño en píxeles | Columnas x | Filas y |
|---|---:|---:|---:|
| [Barthel Pr, Commons](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) | 1000 × 262 | 423–584 | 96–117 |
| [Barthel Qr, Commons](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) | 1000 × 301 | 710–884 | 138–165 |

El origen es cero en la esquina superior izquierda. Ambos extremos se incluyen. De cada columna se guarda el mínimo del canal rojo, en una escala de 0 a 255. Para cada umbral se clasifica la columna como ocupada si su mínimo es estrictamente inferior al umbral. El programa fija tres ventanas contiguas por caso y obtiene el primer y el último píxel horizontal ocupado de cada figura. El espacio es el número de columnas libres entre los extremos consecutivos. Los claros internos de un dibujo no entran en el cómputo.

## Medidas en columnas

Cada pareja indica espacio **a la izquierda / a la derecha** del signo central, tal como se ve en el dibujo. Los tres umbrales cambian el tratamiento de los bordes grises del mismo archivo.

| Línea y centro | Grupos observados | 100 | 140 | 180 |
|---|---|---:|---:|---:|
| Pr5 G36 | 386:8 – 110 – 15 | 3 / 4 | 3 / 3 | 3 / 3 |
| Pr5 G40 | 81.61 – 27 – 15 | 3 / 2 | 3 / 2 | 3 / 2 |
| **Pr5 G44** | 81.61 – **13** – 15 | **3 / 4** | **3 / 4** | **3 / 3** |
| Pr5 G48 | 8.61 – 200 – 15 | 3 / 3 | 2 / 3 | 2 / 3 |
| Qr5 G43 | 551d – 110a – 15a | 3 / 4 | 3 / 4 | 2 / 4 |
| **Qr5 G47** | 551d – **13** – 15b | **1 / 5** | **1 / 5** | **0 / 5** |
| Qr5 G51 | 551d – 200 – 15 | 5 / 4 | 4 / 4 | 3 / 4 |

Con umbral 140, las tres figuras de Pr5 G44 ocupan x = 501–513, 517–522 y 527–531. En Qr5 G47 ocupan 771–787, 789–801 y 807–814. En Q la columna 788 tiene mínimo 150. Al subir el umbral a 180 se pierde la única columna libre a la izquierda de 13. **Cero columnas libres no implica contacto entre trazos.** Pueden ocupar alturas distintas.

La medida depende de la mano del dibujante, del ancho de cada figura, de la selección de ventanas y de la reducción digital. En Q también cambia la variante de 15. La escala de una copia no ha sido calibrada contra la otra. No se infieren distancias en la madera, límites de palabra ni valores de lectura. Para someter esta preferencia a una prueba material harían falta fotografías de las dos zonas con los controles vecinos.

## Reproducción

Desde la raíz, `node baston/espaciosPQ.js` muestra los 21 resultados. `node baston/espaciosPQ.js --verificar` comprueba coordenadas, dimensiones, huellas registradas, mínimos por columna y todas las parejas de la tabla. Esta comprobación funciona sin las imágenes.

Para repetir también la extracción, con PowerShell 7 en Windows y las dos copias exactas de consulta, ejecutar lo siguiente desde la raíz.

```powershell
pwsh -NoProfile -File baston/espaciosPQ.ps1 -Pr platePr.png -Qr plateQr.png | node baston/espaciosPQ.js --entrada --verificar
```

Las imágenes de resolución original de Commons tienen otras dimensiones. El extractor comprueba las huellas SHA-256 antes de medir. Un reescalado distinto puede alterar los perfiles aun si coincide el ancho. El archivo JSON conserva los 337 mínimos necesarios para revisar las cifras sin redistribuir las imágenes.
