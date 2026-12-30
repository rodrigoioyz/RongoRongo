# B532 · El movimiento no acompaña de forma obligatoria a 384

29 de diciembre de 2026 · [Hipótesis de partida B531](br4Gesto.md) · [Programa](limitesGesto.js) · [Repartos y ejemplos](limitesGesto.json)

**La pista de Br4 y Br7 no se generaliza a los dos 384 de Tahua.** En Br3 hay lecturas con *oho*, pero su correspondencia con las tres figuras depende de qué se permita omitir.

## Tahua Aa1, dos figuras sin el verbo

En las 83 líneas solo una ventana tiene 445 y 025 a siete grupos de distancia. Solo una ventana oral tiene *herehua* y *pure* a siete segmentos. Coinciden en Aa1. Se eligieron esos extremos mirando el pasaje y no se exigieron las palabras interiores.

| Grupo en D1 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 |
|---|---|---|---|---|---|---|---|---|
| Signo | 445 | 063 | **384** | 015 | **384** | 066 | 498 | 025 |
| W | 73 | 74 | **75** | 76 | **77** | 78 | 79 | 80 |
| Término | *herehua* | *hakaturou* | *tagata* | *henua* | *tagata* | *ika* | *hoea* | *pure* |

En D2 empieza en G63. El [recitado de Aa1, IX, manuscrito p. 194](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=17) da dos expresiones de persona, sin *oho* en ninguna de las ocho posiciones. En toda la línea solo aparece en W101. Las dos menciones de *tagata* coinciden con los dos 384 si se asigna un segmento por grupo. Esa lectura es condicional. Fuera de Aa1, la palabra *herehua* y 445 no vuelven a coincidir en una misma línea. No se propone un desciframiento de 445.

## Br3, tres figuras antes del primer movimiento posible

Usar 755 en G22 frente a *tara* en W28, como posibilidad derivada de [B503](ev7386.md), y 001 en G36 frente a cada una de las dos menciones posteriores de *henua*. Quedan 13 grupos interiores, con 384 en G27, G29 y G31. Repartirlos en orden, dando a cada W un bloque de uno o más grupos. Una palabra puede cubrir más de una figura. Se examinan todos los repartos, sin asignarles una probabilidad.

| Extremo en la voz | W con *oho* dentro | 0 figuras cubiertas | 1 | 2 | Las 3 |
|---|---|---:|---:|---:|---:|
| W35 | 34 | 736 | 50 | 6 | **0** |
| W38 | 34, 36, 37 | 166 | 281 | 48 | **0** |

El primer 384 ocupa la quinta posición interior. Si cada segmento recibe al menos un grupo, el quinto grupo no puede pasar de W33. [El primer *oho* posterior a W28 está en W34](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=5).

**Si se deja exactamente un W sin correspondencia**, las tres figuras pueden quedar junto a *oho* en 5 de 2970 repartos con W35 y en 70 de 7128 con W38. Para W35 exige concentrar nueve grupos en W34. Con un máximo de tres grupos por W, quedan cero y diez soluciones respectivamente. Ese tope es un control de sensibilidad. No constituye una ley de la escritura.

Es posible que Metoro añadiera explicaciones, omitiera figuras o que alguna de las referencias elegidas sea incorrecta. La conclusión segura afecta a la predicción mecánica de un verbo. Se mantiene abierta una relación contextual con el movimiento. [Ca10](../mamari/lecturaCa.md#ca10) requiere un control aparte porque 384 se une a 002.

Ejecutar `node cotejo/limitesGesto.js --verificar`.
