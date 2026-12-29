# Tahua, dos referencias para separar 001 de 016

**B43 · 27 de diciembre de 2026** · [B32](koti.md) · [B38](lenguaKoti.md) · [B40](anclasBv8.md) · [Programa](marcoAa6.js) · [Datos](marcoAa6.json)

**En Aa6 se puede colocar 001 frente a *te henua* y el siguiente 016 frente a *no te koti pu* sin usar esas dos expresiones para buscar los extremos.** Esto resuelve un desacuerdo de posición entre ediciones del mismo pasaje. Es un cotejo exploratorio de un caso conocido, no un acierto a ciegas.

## Dos extremos coincidentes

Se partió de dos asociaciones ya trabajadas, [007 y Rei](../experimentos/Rei_007.js) y [209 con la mención de un rostro y el número dos](../experimentos/Prueba_209.js). Se enumeraron todas las parejas ordenadas de 007 y 209 simples de una línea de M y todas las de *Rei* y un segmento con *ariga* y *erua* de una línea de O. No se impuso una distancia al buscar.

| Lugar | Extremo inicial | Interiores | Extremo final |
|---|---|---|---|
| D1, G22–26 | 007 | 045 · 001 · **016** | 209 |
| D2, G21–25 | 007 | 045 · 001 · **016** | 209 |
| O, W25–29 | *Rei* | *haki puo* · *henua* · ***koti*** | *ariga* y *erua* |

De los tres pares gráficos en cada edición solo Aa6 dista cuatro posiciones. De los seis pares orales solo el de W25–29 dista cuatro. El otro final de la línea, W38, dista trece. Al exigir solo *ariga* al final, hay doce pares orales y se mantiene una única distancia cuatro. Una regla de un segmento por grupo resulta compatible en este tramo. En B32 la distancia de 016 a W28 era dos en D1 y tres en D2 al usar una proyección proporcional de toda la línea.

[El texto gráfico de Aa6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=54) deja abierta la elección 045?/046? y precisa 209b. Se usó el número de base para el extremo, sin decidir el primer interior. En [la voz, cuaderno p. 214](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20), la presencia de *pu* en la expresión de W28 impide atribuir automáticamente todo el segmento a la idea de cortar.

Al excluir Aa6 y Bv11 y aplicar ±2 con emparejamiento único, 007 y *Rei* coinciden 30/37 en ambas ediciones, frente a 5,77 de media al rotar cada línea. Para 209 simple y *ariga* con *erua* queda **un solo caso**, Cb14, 1/1 frente a 0,19. La fuerza de las dos referencias es desigual. No se impone el desfase de Aa6 a otro pasaje.

## Qué cambia al contrastar la fuente

El [índice de los signos 16 y 17](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=105) incluye Aa6 en 16 y no en 17. El 017 que las dos matrices incluyen antes del 016 de esta línea no está confirmado por la transcripción corrida de Barthel. Allí se encuentra una zona incierta después de 321. De modo que «Aa6 contiene las dos grafías» en [B32](koti.md) es una afirmación sobre las matrices. No puede darse por corroborada en ese impreso. Al apartar ese grupo de Aa6, las siete coincidencias de 017 y *kotia* no cambian, pero la muestra pasa de catorce a trece. No se altera la versión publicada de B32.

## Desde la voz hacia el texto

Se buscan los diecinueve segmentos con *koti*, *kotia* o *kokoti*, contando una vez la duplicación de Ab2 y sin Bv11. Se pregunta primero si existe **en cualquier lugar de su línea** un 016 o 017. Es un requisito deliberadamente débil. En ambas ediciones fallan cuatro segmentos, Br10 W32, Ab2 W39, Ev3 W22 y Ev6 W21. Compartir línea en los otros quince no garantiza proximidad ni asigna quince signos diferentes.

- En [Br10](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=58) el centro proporcional de W32 es 000 en ambas matrices y el impreso propone **015?** entre 290.053 y 002. W32 reúne *ua*, *koti* y *henua*. No se reemplaza el dudoso por 016 para salvar una lectura.
- En Ab2, Ev3 y Ev6 hay una base 001, en ocasiones unida, a dos grupos o menos del centro de la mención de *kotia*. No se contaron como aciertos. 001 es frecuente y la asociación de Aa6 es con *henua*.
- En Cb14 W19, *kokoti* coincide en línea con un 017, pero el único 017 está en G8 y ya tiene una correspondencia próxima con *kotia* en W9. El final de [Cb14](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=62) contiene 052x y daño. La simple medida por línea sobrestima el alcance de la regla.

Ejecutar `node baston/marcoAa6.js --verificar`. Los campos g y rev registran pares gráficos en ambos sentidos. v y basico registran pares de voz con y sin la exigencia de *erua*. Los extremos se numeran desde uno.

### Próxima prueba

En Ca9 y Cb14 ya se observó la secuencia de bases 017 – 325 – 040/041 y, en el recitado, *kotia* dos puestos antes de *marama*. Se buscarán las dos últimas figuras sin consultar qué las precede. Se contrastarán todos los inicios gráficos y todos los segmentos dos puestos antes de *marama*, distinguiendo los que siguen a *kotia* a esa distancia. Se comprobará la dirección inversa y el control sin 325. Los dos ejemplos son conocidos y proceden de Mamari.
