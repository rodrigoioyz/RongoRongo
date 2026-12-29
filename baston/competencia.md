# ¿430 y 048 reciben las mismas palabras?

**B51 · 27 de diciembre de 2026** · [Criterio y antecedentes](planCompetencia.md) · [Programa](competencia.js) · [Recuento por línea](competencia.json) · [Comparación de los marcos](relevo430.md)

**Los signos simples se distinguen en el recitado de Metoro.** Si se deja competir a 430, 048 y 047 por las mismas cuatro palabras, 430 obtiene 21 correspondencias con *manu* o *moa* y ninguna con *mauga* o *heke*. Para 048 el resultado se invierte en buena parte, con 12–13 correspondencias con *mauga* o *heke* y hasta dos con *manu* o *moa*. Las líneas sin correspondencia cuentan en los denominadores.

La explicación de trabajo para **006.074 – X.076 – 070** es que dos figuras diferentes pueden llenar un mismo lugar. La voz de los signos simples debilita la idea de equivalencia general. **No hay un solo 048.076 en la muestra recitada.** El resultado no elige palabras para los dos compuestos ni identifica una dirección del cambio.

## Un marco que permite localizar 048

Se buscaron todos los grupos simples inteligibles entre dos 008 simples y todos los segmentos entre dos que contienen *hetuu*. Al admitir también *raa* a cada extremo se recuperan las mismas tres líneas por las dos vías. Solo hay un marco por vía en cada una, de modo que se pueden comparar los interiores sin escogerlos por distancia. La ubicación supone que las figuras repetidas y las menciones repetidas se corresponden.

| Línea | Grupo inicial D1 / D2 | Grafía en Barthel | Primer segmento de O | Palabras seleccionadas |
|---|---|---|---|---|
| Ab4 | 55 / 55 | 008 – **048** – 008 | 65 | *hetuu* – ***mauga*** – *hetuu* |
| Bv8 | 37 / 37 | 008 – **053** – 008 | 55 | *raa* – ***ua*** – *raa* |
| Br7 | 33 / 34 | 008 – **095f** – 008 | 39 | *raa* – ***kava*** – *raa* |

El impreso conserva una marca en 095f. Los controles se leen en [Barthel, pp. 45–49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) y [los recitados](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf). El caso de Bv8 aporta un ejemplo de 053 frente a *ua* ajeno a las líneas de [B48](extremoCb1.md). En Br7 la localización de *kava* frente a 095f merece cautela. La tabla de Barthel para *kava* no incluye ese signo. Los marcos ayudan a situar segmentos sin garantizar una lectura literal.

En una comprobación posterior, [Ra1](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) también imprime **008 – 048 – 008**, entre 004 y 493?. La secuencia empieza en Ra1 G20 de M en D1 y Rb2 G15 en D2. Es una repetición escrita en otra pieza. No existe la voz de R en O.

## Una pareja que se puede dividir

En O se encuentran tres parejas contiguas de signos simples entre 047 y cualquiera de 430 o 048. Todas son **430 – 047**, en Ca10 G26, Ca11 G19 y Ca12 G4. En la voz, los pares *manu* – *mauga* empiezan respectivamente en W28, W17 y W4, con otras palabras en algunos segmentos. Ca10 y Ca11 tienen además otro par oral de ese orden. La comparación de [B46](vozLunas.md) con *marama* permite distinguirlos. Hay diez parejas orales contiguas entre los dos conjuntos de palabras en todo O. Las otras siete no aportan otra pareja gráfica de los dos signos elegidos. La serie de Mamari ya estaba descrita en [R194](../mamari/serieMoko.md).

## Competencia por un mismo segmento

El algoritmo usa únicamente posición y orden para asignar los grupos elegibles a segmentos que contienen alguna de las cuatro palabras. Puede cruzar las categorías. Una pareja formada toma el segmento entero. Se maximiza el número de parejas dentro del radio de dos [de B32](koti.md) y se minimiza después la suma de distancias. Los intervalos indican extremos entre empates, no incertidumbre estadística. El grupo de Ab8 con centro W88 empata entre W87 con *mauga* y W89 con *moa*. Los máximos de ambas columnas no se pueden sumar.

| Simples | Total D1 / D2 | Asignados D1 / D2 | *manu* o *moa* D1 / D2 | *mauga* o *heke* D1 / D2 |
|---|---:|---:|---:|---:|
| 430 | 31 / 30 | 21 / 21 | 21 / 21 | 0 / 0 |
| 048 | 18 / 17 | 14 / 13 | 1–2 / 0–1 | 12–13 / 12–13 |
| 047 | 13 / 13 | 11 / 11 | 1 / 1 | 10 / 10 |
| 430 tras exclusiones | 20 / 19 | 10 / 10 | 10 / 10 | 0 / 0 |
| 048 tras exclusiones | 15 / 14 | 11 / 10 | 1–2 / 0–1 | 9–10 / 9–10 |
| 047 tras exclusiones | 6 / 6 | 4 / 4 | 0 / 0 | 4 / 4 |

Los 21 de 430 se dividen en nueve *manu* y doce *moa*. Los 12–13 de 048 se dividen en 9–10 *mauga* y tres *heke*. De los diez de 047, seis son *mauga* y cuatro *heke*. Se excluyeron Br1, Br2, Ab4 y Ca9–12 en las filas finales. Se conocían otros casos y no se trata de una muestra ciega. Las dos matrices comparten recitador. Los dos conjuntos de palabras son alternativas en el repertorio de Barthel. No se les atribuye un significado común.

**Sensibilidad.** Si también compiten 400, 600, 630, 097 y 134 y se aceptan compuestos con todos los componentes legibles, 430 obtiene *manu* o *moa* en 25/57 en cada edición y nunca las otras dos palabras. Para 048 hay 18–19 correspondencias con *mauga* o *heke* entre 31 y 30 grupos respectivamente. Para 047 son 13 entre 17 y 16. El amplio número de grupos sin pareja impide convertir el contraste en un vocabulario automático.

**Con 076 la evidencia cambia.** En Br10 la mención de *manu* de W18 va con el primer 430.076 en el cálculo amplio de D1 y con el 600 inmediato anterior en D2. Bv5 carece de una de las cuatro palabras junto a 430.076. En Bv7, tres grupos 320.048 se disputan dos *mauga*. El programa escoge los dos primeros por distancia. Hay que cotejar el final de la serie con 102f antes de atribuirla por posición.

Para reproducir ejecutar `node baston/competencia.js --verificar`. El programa comprueba las etiquetas contra [el diccionario del proyecto](../experimentos/Diccionario_HPQ.js). En el JSON, `ave` agrupa *manu* y *moa*, `monte` agrupa las dos opciones de 047 y 048, y `n` indica el total asignado. Se da por separado cada palabra. Los códigos orales 273 y 330 corresponden a *heke* y *mauga*. Un grupo con varias bases elegibles compite una vez sin atribución a un componente individual. No se quitan de la línea los grupos inciertos al calcular centros.
