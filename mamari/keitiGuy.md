# R214–R215 · ¿Dónde retomó Metoro el final de Ev1?

24 de diciembre de 2026 · [Guy, 1999](https://doi.org/10.3406/jso.1999.2083) · [Código](transposicionKeiti.js) · [Resultados](keitiResultados.json) · [Controles de posición y orden](controlesKeiti.md) · [Longitud del registro](registroJaussen.md)

**En las dos ediciones mejora el ajuste cuando el final escrito de Ev1 se coloca después de Ev2.** La observación histórica pertenece a Guy. Aquí se examina hasta dónde se puede recuperarla con asociaciones aprendidas en otras tres tablillas.

## R214 · Qué estaba propuesto

- Guy (1999, pp. 126–128) distingue el orden de las líneas de la dirección dentro de cada una. En la segunda cara recitada de Mamari cambia el orden de las líneas. En la de Keiti, Metoro procede desde el final de cada línea. Guy atribuye a Barthel (1958, p. 202) la observación de la inversión en Keiti.
- En la figura 2 y el texto de las pp. 127–128, Guy propone que Metoro omitió seis signos al comenzar Ev1 y los retomó en el sentido de la escritura después de Ev2. Son los primeros que habría encontrado al recorrer la línea al revés y los últimos en el orden escrito. Así se entiende la diferencia entre el resumen inglés y el cuerpo del artículo.
- Guy reconoce correspondencias entre signos y palabras. Recoge la interpretación descriptiva de Métraux (1940, p. 396, citado por Guy, p. 128) y la reserva de Barthel sobre las denominaciones aisladas en esa cara de Keiti (p. 129 de Guy). Su conclusión de la p. 131 cuestiona que se puedan usar como lectura. La regularidad cuantificada aquí es compatible con esa crítica. El ajuste no informa sobre la intención del recitador.

### Seis signos, siete segmentos orales

La figura 2 agrupa dos expresiones en la última posición. En las matrices, el final del recitado de Ev2 ocupa W40–W46 de 46 segmentos. La [edición digital de Ev2](https://www.kohaumotu.org/rongorongo_org/metoro/ev02.html) cuenta 45 y el tramo corresponde a W39–W45. Antes de llegar allí, esa edición une *aveave te kahi*, separado en W12 y W13 en el proyecto. Véase también [Barthel, 1958, p. 198](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=30). El programa conserva la división original de la matriz.

| Fuente | Seis posiciones finales de Ev1 en el sentido de la escritura |
|---|---|
| Guy, figura 2 | `254 · 009 · 004.064 · 050 · 001 · 005.037` |
| D1 | `? · 009 · 004.064 · 050 · ? · 005.037` |
| D2 | `006.? · ? · 009 · 004.064 · 050.? · ?` |

El punto une componentes. «?» representa el cero gráfico de la matriz. D1 coincide en cuatro posiciones y deja dos indeterminadas. En D2 los grupos 009 y 004.064 están una posición más a la derecha y falta 005.037 en esta ventana. Guy explica en la p. 131 que cuenta una ligadura como un signo y excluye los dañados total o parcialmente. Las seis últimas casillas de una edición pueden abarcar un tramo físico diferente. Para identificar las incisiones hay que cotejarlas con los testimonios visuales conservados.

## R215 · Repetición de 62 configuraciones

Se entrenó el modelo con las 66 líneas de B, A y C. Se reservaron las 17 de E. El código comprueba contra las matrices gráficas que los grupos de Er ya siguen el orden escrito y los de Ev ya están invertidos. Se mantienen fijos los segmentos orales. Se quitan los primeros k grupos de la Ev1 preparada para el recitado y se ponen al final de Ev2. Para seguir el sentido escrito se invierte el bloque extraído. El otro ensayo conserva su orientación en la matriz oral.

| Ajuste conjunto por unidad oral, en nats | D1 | D2 |
|---|---:|---:|
| Sin traslado | −0,1228 | 0,0168 |
| Seis, sentido escrito | 0,2441 | 0,1185 |
| Seis, sentido inverso | 0,1956 | 0,1238 |
| Máximo entre los 31 ensayos de cada edición | 0,2463 con 8 | 0,1522 con 4 |

Cada edición tiene una base y dos orientaciones de 1 a 15 grupos. En D1 las cuatro primeras soluciones por ajuste emplean de cinco a ocho grupos. En D2 las seis primeras emplean de tres a cinco. Son tamaños observados entre las mejores soluciones, sin interpretación de intervalo de confianza. Con seis grupos, la preferencia por el sentido escrito cambia de signo en D2.

### Qué se midió

Se estiman asociaciones entre componentes gráficos y unidades orales durante ocho iteraciones con distancia gaussiana de escala dos y radio inferior a cinco segmentos. Al puntuar se promedian las probabilidades de los componentes dentro de 2,5 grupos de la posición proporcional del segmento. El modelo combina un 70 % de la estimación por componente con un 30 % de frecuencia oral. Un componente desconocido recibe la frecuencia de fondo, y una unidad oral ausente del entrenamiento tiene fondo 0,00002. Una ventana sin componentes usa todos los de la línea. El puntaje es el promedio del logaritmo natural de la razón frente al fondo, con cada unidad oral de Ev1 y Ev2 contada una vez. Los ceros gráficos dejan su posición y no aportan componentes. El cero oral sí es una unidad.

Para comparar caras se resta en cada línea el promedio obtenido al desplazar circularmente los segmentos de 4 a m−4 posiciones, donde m es su cantidad. La tabla da igual peso a cada línea. El campo `ponderada` del JSON permite ponderar por unidades orales.

| Media del ajuste local | D1 | D2 |
|---|---:|---:|
| Er, nueve líneas | 0,4917 | 0,5051 |
| Ev, ocho líneas, antes de trasladar | 0,4578 | 0,4896 |
| Ev tras el traslado de seis en sentido escrito | 0,5632 | 0,5219 |

La media de Ev tras el traslado supera descriptivamente a la de Er. Ponderando por unidades orales, Ev ya la supera antes del cambio. La diferencia entre caras no constituye una prueba de equivalencia ni demuestra que una frase conserve su significado al invertirla.

### Reproducción y procedencia

Ejecutar `node mamari/transposicionKeiti.js` desde la raíz. El archivo [de datos](../experimentos/Viento_lluvia.js) lleva SHA-256 `2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d`. Para contrastar las 62 filas con el JSON externo se admite `node mamari/transposicionKeiti.js RUTA_AL_JSON`. El control integrado `node verificar.js` compara el cálculo con el resultado conservado en este repositorio.

Se repitió además el programa Python recibido, reconstruyendo la función auxiliar `ajuste` de `orden_lectura.py` a partir de la identificación de líneas de `pruebas_metoro.py`. En Python coincidieron todos los campos del JSON interpretado. En Node se cotejaron las dos ventanas gráficas, el orden de los ensayos, los 62 puntajes y los 124 valores locales con la precisión del archivo. Esto verifica los resultados publicados a ese redondeo. La implementación original de la función auxiliar sigue sin cotejo directo.

| Archivo de referencia | SHA-256 |
|---|---|
| `transposicion_keiti.py` | `ba22844f61075d646c426ab8a319577d9970ee12264302f071274673a1b63dd9` |
| `resultados_transposicion.json` | `bd5cc338a080d34b09ec78b051e72df6da9a970e712c542e098cbcd2f3922b40` |
| `pruebas_metoro.py` | `f8f2382829994ae2166bd0e24a389c3363f6019f8c2eaf03c6d026a2cbfaa3a1` |
| `orden_lectura.py` reconstruido | `ddcafa27ff3055f7b8f84704bdfcf5cc9cb97880f25ae83aad712459c9a01bc5` |
