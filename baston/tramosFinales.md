# La comparación más larga es entre Q y H

**B373–B374 · 28 de diciembre de 2026** · [Antecedente](vecinosFinales.md) · [Programa](tramosFinales.js) · [Cada comparación](tramosFinales.json)

## B373 · Prolongar los dos entornos sin leer el centro

Partimos de las diez entradas de [B367](ordenFinales.md) en total, cuatro en P, tres en Q y tres en H. Para las 45 parejas se oculta el último grupo anterior al cierre en ambas entradas. Se avanza hacia cada lado hasta la primera diferencia, el primer campo dudoso o el extremo de la línea. La única unión de líneas permitida es Hr5–Hr6, que continúa el pasaje en la [edición sinóptica](https://kohaumotu.org/Rongorongo/Paralleltexts/PHQ05.html). Para P y Q no se añadió el renglón siguiente. El ensayo se diseñó después de ver la coincidencia de B370.

| Lugar | Dos grupos anteriores | Centro oculto | Seis grupos posteriores |
|---|---|---|---|
| Qr5 #47 | 22cf – 551d | **13** | 15b – 22cf – 551d – 200 – 15 – 22cf |
| Hr5 #56 | 22cf – 551d | **110y** | 15b – 22cf – 551d – 200 – 15 – 22cf |

**Ocho coincidencias contiguas al centro, dos antes y seis después**, el mayor total de la muestra con letras. El siguiente máximo es cinco. Por la izquierda interrumpen la coincidencia 15a y 15b. A la derecha 8a y 8. Sin permitir el salto de línea quedan dos a cada lado. El acuerdo de Pr5 #40 y #44 con 27 y 13 llega a uno antes y dos después. Los 110a y 110y de Q y H dan dos antes y ninguno después.

Se comprueba el pasaje con el [cotejo Qr5 con Hr5–6](https://richardsproat.com/ror/matches/Qr05_Hr05.html). La [p. 62 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=72) dispone de otra manera la fila de H. Allí se imprime 551–110 ya después de la entrada con 554 y no se explicita el grupo 141h:59x de la transcripción digital de H. Se inspeccionó la página. Los blancos y rayas del sinóptico no miden pérdidas en la madera. No mezclamos sus coordenadas con las del inventario digital.

## B374 · Qué añade 15b y qué depende de la segmentación

En el archivo de grupos con letras solo hay tres campos 15b aislados, Qr5 #48, Hr5 #53 y Hr5 #57. Los preceden 13, 141h:59x y 110y. El último coincide con Q en los ocho vecinos. El candidato 110a de Q va ante 15a. **El 15b distingue dos lugares de Q, pero por sí solo no identifica una entrada en H.**

En las tres representaciones sin letras, la coincidencia de 13 en Q con 110 en H pasa a tres antes y siete después. También aparece una coincidencia de siete antes y dos después para el mismo 13 frente al 200 de H. Es una advertencia sobre el efecto de repetir el marco. Al conservar las letras, esta última comparación pierde la continuidad por la derecha.

**Lectura conjunta con B367.** Si se fija la posición por la entrada completa de 200 y las formas de los cierres, 13 y 110y son los mejores candidatos a ocupar un mismo lugar entre Q y H. Si se fija por el orden de los finales numéricos sin repeticiones, cabe que H no tenga la entrada con 13. Los dos modelos predicen el mismo pasaje observado. La coincidencia local no establece sinonimia, y la existencia de 110a y 13 consecutivos en Q desaconseja reemplazar todos los 110 por 13. [Horley, 2013, p. 54](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) también contempla que 110 y 13 puedan ser signos compuestos.

Para repetir la comparación, ejecutar `node baston/tramosFinales.js I.csv tablets.json --verificar`.
