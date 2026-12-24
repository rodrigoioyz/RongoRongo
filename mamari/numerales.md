# R205 · ¿Seguía Metoro las repeticiones de Mamari?

23 de diciembre de 2026 · [Protocolo anterior al cálculo](planNumerales.md) · [JavaScript](numerales.js) · [Datos por línea](numerales.json) · [Ca11](lecturaCa.md#ca11)

**En Mamari, las menciones de dos y tres caen cerca de repeticiones de la cantidad correspondiente con más frecuencia de la esperada al desplazar el recitado.** Se observa incluso al retirar Ca6–Ca8. Fuera de Mamari el resultado depende del margen aceptado. Es compatible con alguien que cuenta figuras visibles. No permite decidir cómo se expresaba un número en la lengua de la inscripción.

## Réplica del informe recibido

Se excluyeron Ca10 y Ca11, que motivaron la idea. Se usaron repeticiones máximas exactas de dos o tres grupos, y *erua* o *etoru* a no más de dos segmentos orales de la proyección del centro. Cada mención y cada racha cuentan como máximo una vez. G denota grupo gráfico y W segmento oral. Las dos matrices usan **el mismo recitado**.

| Muestra | Líneas | Menciones de dos o tres | Aciertos D1 / D2 | Esperados D1 / D2 | Probabilidad unilateral D1 / D2 |
|---|---:|---:|---:|---:|---:|
| Todas las incluidas | 81 | 66 | 22 / 23 | 9,71 / 9,69 | 0,0000346 / 0,00000988 |
| Mamari | 26 | 32 | **16 / 17** | 5,63 / 5,62 | 0,0000105 / 0,00000208 |
| A, B y E | 55 | 34 | **6 / 6** | 4,08 / 4,07 | 0,194 / 0,191 |
| Mamari sin Ca6, Ca7 ni Ca8 | 23 | 24 | 12 / 11 | 4,39 / 4,21 | 0,000246 / 0,000926 |

La última fila es un subconjunto. De las 81 líneas, 36 contienen alguno de los dos numerales. El denominador de aciertos es la cantidad de menciones. La probabilidad indica la fracción de combinaciones de desplazamientos que da ese número de coincidencias o más. Se calcula por convolución de las distribuciones de cada línea, incluyendo el giro cero. Las rotaciones conservan las distancias entre menciones en el círculo. Suponen que los desfases entre líneas son independientes y que la posición inicial no tiene privilegio. Si el canto y el texto concentran repeticiones en los extremos, este modelo también puede recoger ese efecto.

Los **16 y 17 aciertos de C** coinciden con el informe recibido. Las otras cuentas, las medias y las probabilidades difieren. El programa de ese informe no acompañaba al resumen. El resultado anterior se conserva como antecedente en R204, separado del recálculo.

**Actualización del 24 de diciembre.** El programa anterior se recuperó con posterioridad. [R212](diferenciaNumerales.md) resuelve la diferencia entre nueve y seis casos externos. Se conserva aquí el cálculo definido en R204.

## Qué distingue las ediciones

En C, 27 menciones son de dos y cinco de tres. Hay 15 parejas correctas de dos en D1 y 14 en D2. De las cinco menciones de tres se emparejan una y tres, respectivamente. Las coincidencias abarcan 11 tipos de grupo en cada edición.

- Cb1 W16 encuentra los dos 095 de G17–18 en D1. En D2 se pierde ese acierto.
- En Ca8 W1, la triple de 040 está en D2. El comienzo difiere en D1.
- En Ca6 W6 la triple de 381 queda a tres segmentos en D1 y a dos en D2. Solo entra en D2 con el margen principal.

**Ca5 es el mejor ejemplo fuera del tramo lunar.** Las cuatro parejas quedan en el mismo orden y con los mismos códigos en D1 y D2.

| Grupos en Ca5 | Repetición | Segmento | Palabras de Metoro |
|---|---|---|---|
| G8–9 | 730 × 2 | W9 | *erua mago* |
| G10–11 | 022 × 2 | W10 | *te hokohuki erua* |
| G26–28 | 700 × 3 | W25 | *etoru kahi* |
| G33–34 | 081 × 2 | W31 | *erua ahi* |

Una quinta racha, 385 × 2, queda sin pareja. Y hay contraejemplos directos. En Cb13 W16 se recitan dos lunas justo donde G16–18 contiene tres 040 en ambas matrices. Los emparejamientos de Ca5 no son traducciones de los códigos.

## Separar posición y cantidad

Al mantener fijas las posiciones orales y permutar solo las etiquetas «dos» y «tres» dentro de cada línea, se esperan 12,5 aciertos en C en ambas ediciones. La probabilidad de igualar el observado es 1/108, aproximadamente 0,00926, en cada una. **Solo Ca5, Ca6, Ca8 y Ca9 cambian de puntuación al permutar las etiquetas.** Sin las líneas lunares queda 1/12, aproximadamente 0,0833. Por tanto, la evidencia de proximidad fuera de esas líneas es más clara que la de distinguir específicamente dos de tres.

En las otras tablillas las seis coincidencias son dobles. Ninguna línea cambia su puntuación al redistribuir las etiquetas con el margen principal. La prueba condicional carece allí de capacidad para distinguir cantidades. En términos de posiciones, A aporta 3 de 19, B aporta 1 de 6 y E aporta 2 de 9. En Ab7 cambia incluso el emparejamiento concreto entre ediciones.

Bajo el modelo de giros, la diferencia observada de proporciones de aciertos entre C y el resto es 32,4 y 35,5 puntos porcentuales. Las colas unilaterales correspondientes son 0,000728 y 0,000243. El modelo compara con la ausencia de alineación en ambos conjuntos. No estima si la destreza de Metoro cambiaba de una tablilla a otra.

## Qué cambia con el criterio

| Variante | C, D1 / D2 | Fuera, D1 / D2 | Probabilidad fuera, D1 / D2 |
|---|---:|---:|---:|
| Radio 1 | 13 / 14 | 3 / 4 | 0,518 / 0,273 |
| Radio 2, principal | 16 / 17 | 6 / 6 | 0,194 / 0,191 |
| Radio 3 | 17 / 17 | 9 / 9 | 0,0429 / 0,0400 |
| Añadir *e rua* y *e toru*, radio 2 | 16 / 17 | 6 / 6 | 0,223 / 0,221 |
| Retirar grupos que contengan 002 o 040, radio 2 | 11 / 11 | 6 / 6 | 0,157 / 0,154 |

El margen mayor recupera nueve fuera, pero da 26 aciertos totales en las dos ediciones y no reproduce el resto del informe. Es un control de sensibilidad entre varios ensayos relacionados, sin ajuste por multiplicidad. No lo seleccionamos como prueba principal. Retirar 002 y 040 mantiene un exceso de coincidencias en C frente a los giros, con probabilidades de 0,00128 y 0,000905. En esa variante la permutación de cantidades da 0,0556 en ambas ediciones.

## Qué decía Ca11

En la secuencia final, G21, G24–25 y G28–30 contienen respectivamente uno, dos y tres 002. W19 dice *te inoino*, W22 añade *erua* y W25 empieza con *etoru*. **El «uno» es la cuenta gráfica del investigador. En W19 no se transcribió un numeral explícito.** Esta línea y Ca10 permanecieron fuera del contraste.

## Reproducción

Desde la raíz ejecutar `node mamari/numerales.js`. El argumento `--guardar` regenera el JSON. Cada fila contiene las rachas, las menciones, las parejas G y W, el histograma de giros por número de aciertos desde cero y las puntuaciones de las permutaciones. Los controles automáticos cubren daños, rachas largas, asignación ordenada y cálculo de la cola. La [enumeración directa de emparejamientos](comprobarNumerales.js) se contrastó además con la programación dinámica en 8448 giros, incluidas las dos líneas excluidas de cada matriz.

[Transcripción de Mamari, Barthel, p. 194](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26) · [Ca5](lecturaCa.md#ca5) · [Cb13](lecturaCb.md#cb13) · [Voz y variantes](vozMamari.md)
