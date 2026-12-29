# Dónde cambia solo el signo central

**B370–B372 · 28 de diciembre de 2026** · [Plan](planFinales.md) · [Código](vecinosFinales.js) · [Concordancias](vecinosFinales.json)

## B370 · Los dos contrastes que conservan los tres vecinos

Se compararon todos los casos de los seis pares posibles entre los signos 13, 27, 110 y 200, sin elegir la figura anterior ni el par siguiente. Se respetaron los límites de renglón. Se excluyeron campos ilegibles, anotaciones dudosas y separadores como vecinos válidos. El primer inventario conserva letras y ligaduras en los tres vecinos. Véase [B335](variantes13.md) para las variantes V que se pierden incluso en ese archivo.

| Lugar | Anterior | Centro | Dos grupos siguientes | Interpretación |
|---|---|---|---|---|
| Pr5 #40 | 81.61 | 27 | 15 – 22cf | Primera de las dos con 81.61 en P |
| Pr5 #44 | 81.61 | 13 | 15 – 22cf | Entrada siguiente de P |
| Qr5 #47 | 551d | 13 | 15b – 22cf | En Q, después de la entrada con 110a |
| Hr5 #56 | 551d | 110y | 15b – 22cf | En H, después de la entrada con 141h:59x |

Fuentes con letras [Pr5 y Qr5](https://richardsproat.com/ror/matches/Pr05_Qr05.html) y [Qr5 y Hr5](https://richardsproat.com/ror/matches/Qr05_Hr05.html). Las primeras dos filas son **dos entradas distintas de una misma tablilla**, aunque los tres vecinos elegidos sean iguales. Las otras dos pertenecen a versiones paralelas y son candidatas a una diferencia en el mismo sitio. El [orden común de B367](ordenFinales.md) ofrece otra explicación. Conviene prolongar la comparación hasta la entrada siguiente sin usar la terminación para alinear.

Dentro de Q las tres filas dicen 551d – 110a – 15a – 22cf, 551d – 13 – 15b – 22cf y 551d – 200 – 15 – 22cf. Cambia también la variante gráfica de 15. En P la fila de 200 empieza por 8.61 en vez de 81.61. **No hay pareja 13 y 200 con los tres vecinos idénticos al mantener las letras.**

## B371 · ¿Aparecen otros casos con el mismo esquema?

Se apartan los centros de [B367](ordenFinales.md) por su coordenada, conservando las demás filas de las mismas piezas. Para comparar dos centros libres se requiere el mismo grupo anterior o los dos mismos grupos siguientes. En el JSON el campo `lista` cuenta cuántos miembros del par pertenecen al pasaje, entre cero y dos. Las cifras son parejas de posiciones, con posibles reutilizaciones de un mismo lugar.

| Formas aisladas | Con letras | D1 | D2 |
|---|---:|---:|---:|
| 13 | 10 | 10 | 10 |
| 27 | 46 | 46 | 48 |
| 110 | 5 | 5 | 6 |
| 200 | 83 | 83 | 98 |

Para las tres comparaciones con 13 **ni siquiera se encuentra otro grupo anterior compartido** con 27, 110 o 200 fuera de las entradas de B367. Tampoco se encuentra otra pareja con ambos grupos siguientes iguales. La comparación de 27 con 200 ilustra que sí hay ocasiones de compartir el anterior. En la fuente con letras se recuperan 14 parejas con cinco predecesores distintos, y ninguna conserva además el grupo siguiente. Las otras parejas sin 13 tampoco aportan un entorno de tres vecinos fuera de la lista.

El alcance es limitado. Los grupos sueltos de 110 fuera de las tres entradas en la fuente con letras se reducen a Sa1 #7 y Sa6 #18. No hay base para identificar una oposición gramatical que se repita productivamente. La escasez de ejemplos impide convertir la ausencia en una prueba de nombres propios.

## B372 · Intercambios dentro de compuestos

Se retiró por turno un solo componente y se comparó lo que queda en el mismo grupo, manteniendo su posición, los conectores y las letras de los otros componentes. Cada combinación de dos posiciones distintas se cuenta una vez para el par de componentes escogido. Los resultados no equivalen a testimonios independientes.

| Pareja | Plantilla interna con letras | Pares de posiciones | Pares que conservan además el vecino izquierdo o el derecho inmediato |
|---|---|---:|---:|
| 13 / 27 | X.6 | 20 | 0 |
| 13 / 110 | Ninguna | 0 | 0 |
| 13 / 200 | X.3 | 2 | 0 |
| 27 / 110 | Ninguna | 0 | 0 |
| 27 / 200 | X.76 | 56 | 2 |
| 110 / 200 | 10.X | 1 | 0 |

El contraste 13 / 27 en X.6 procede de cuatro por cinco casos. Tres de los cuatro primeros provienen de otra sección paralela de H, P y Q. En Bv3 #42 se lee 2 – 13.3 – 95 frente a 1 – 200.3 – 95f en Bv4 #28. Si se suprime la letra, los dos grupos compuestos comparten el número siguiente. D2 pierde esta coincidencia. La única pareja 10.X es 10.110 en Ev6 y 10.200 en Pr6. Estos ejemplos permiten investigar el entorno de los dibujos. No son traslaciones limpias del contraste de la lista.

### Auditoría

Los registros de formas sueltas contienen posición, grafía y tres vecinos. Los compuestos añaden el índice de componente desde uno y la plantilla. Los tres dígitos de cada cruce indican coincidencia a la izquierda, a la derecha y dos lugares a la derecha. Por ejemplo, 010 marca solo el vecino inmediato posterior. Las cuatro capas conservan el archivo con letras, ese mismo archivo reducido a números, D1 y D2. Reproducir después de B367 con `node baston/vecinosFinales.js I.csv tablets.json --verificar`.

**Pregunta de seguimiento.** Al buscar la cobertura de las cuatro formas en los recitados, solo Ev6 contiene los cuatro números. 13 aparece solo pero es V13 según Barthel. Los otros tres están unidos. Antes de decidir sobre la figura 10.110 conviene localizar lo que Metoro suele decir al ver 10 sin 110 y al ver 200 sin 22.
