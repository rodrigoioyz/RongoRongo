# B504 · ¿Se pueden predecir *tui* y los numerales por la disposición?

29 de diciembre de 2026 · [Programa](disposicion386.js) · [Todas las combinaciones y los candidatos de cada frase](disposicion386.json) · [Exclusiones previstas](plan386.md)

**Tras retirar los ejemplos ya estudiados, solo queda una pareja de peces consecutivos identificados en la capa oral.** Es Bv8. Los dos quedan a ambos lados de una frontera de grupos. Ningún ejemplo adicional permite comparar directamente dos peces en el mismo grupo contra dos peces aislados.

## Qué se contó

Dentro de cada línea se toman series máximas consecutivas de componentes 700, 710 o 711. Se interrumpe al encontrar otra cifra, un vacío o una incógnita. Se marcan por separado la longitud y el grupo editorial. Así 004.711 – 700.003 cuenta como una pareja mixta y 700 – 022 – 700 como dos sitios de un solo pez. Los puntos no presuponen uniones físicas.

Se busca dentro de un mismo segmento oral *ika* con *tui* y por separado *ika* con *erua* o *etoru*, admitiendo también las grafías separadas de los numerales de [R205](../mamari/numerales.md). Se admite un radio de dos segmentos desde la posición proporcional del punto medio de los grupos extremos. Se retiran Aa7, Er9, Er5, Er6, Cb14 y Ca5 enteras. Se cuentan sitios con alguna mención cercana, no parejas exclusivas. Una frase puede iluminar dos sitios y por eso se da también el número de frases distintas.

| Disposición en las 77 líneas restantes | Sitios D1 / D2 | Cerca de *ika* | Cerca de *tui* e *ika* | Cerca de *ika* con dos o tres |
|---|---:|---:|---:|---:|
| Un pez en grupo independiente | 39 / 39 | 20 / 22 | 3 / 3 | 0 / 0 |
| Un pez en grupo con otro componente | 33 / 39 | 20 / 21 | 0 / 0 | 0 / 0 |
| Dos peces consecutivos en grupos con otros componentes | 1 / 1 | 1 / 1 | 0 / 0 | 0 / 0 |

Los tres sitios corresponden a **dos frases**, Ab4 W94 y Aa3 W30. La primera está a igual distancia de dos 700 separados por 022. La segunda se acerca a un 700 entre dos aves. El recuento de *tui* y numerales de esta tabla se conserva con márgenes de uno a cuatro, pero en el centro exacto desaparecen los tres contactos con *tui*. El cero de los numerales se refiere a las cifras legibles según las matrices. No excluye la restitución discutida al final de Bv9.

## Qué se pierde al reducir todo a posiciones proporcionales

Reincorporando los lugares anteriores, solo hay seis series de dos o tres componentes consecutivos en las dos matrices.

| Lugar | Serie | Qué ocurre en la voz |
|---|---|---|
| Bv8 | 004.711 – 700.003 | Hay *ika* en W23 y W27, sin el numeral ni *tui*. [B180](../baston/bordesBv8.md) ya señaló la repetición anterior. |
| Cb14 | 206.711.711 | [B479](pecesSerieHP.md) la sitúa en una frase de ensartar sin numeral. |
| Ca5 | tres 700 | No hay *ika* en la línea. |
| Er5 | dos 700 | [B495](doblesIka.md) sitúa *tui ika* por vecinos, a cuatro segmentos del centro. |
| Er6 | 711 – 700 | [B494](bordesIka.md) registra tres menciones de *ika* y un signo anterior dudoso. |
| Er9 | dos 700 | [B496](numeroIka.md) sitúa *ika erua* por una repetición a la derecha, a tres segmentos del centro. |

Los dos últimos ejemplos con 700 – 700 en Er5 y Er9 son especialmente informativos porque se mantiene la disposición y cambia lo dicho. La voz puede describir una acción o contar lo que ve. La proximidad automática pierde ambos casos al margen principal. Por eso no se usa la tabla para inferir que los peces aislados codifican un verbo ni que los agrupados excluyen esa acción.

Ejecutar `node cotejo/disposicion386.js --verificar`.
