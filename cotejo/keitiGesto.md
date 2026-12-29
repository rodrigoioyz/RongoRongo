# B534 · Keiti mantiene el verbo y añade la palabra «mano»

29 de diciembre de 2026 · [Programa](keitiGesto.js) · [Los pares completos](keitiGesto.json) · [Primer análisis de Er5 con otros límites](doblesIka.md)

**Dentro de una sola línea, dos figuras del mismo cuerpo con manos distintas preceden a 001. A las dos las puede acompañar *oho*. La segunda mención intercala *rima*, «mano».** El contraste es retrospectivo. La posición de *henua* permite examinarlo sin escoger qué verbo corresponde a cada figura.

## Localizar las cuatro referencias

Buscar las líneas con al menos dos grupos simples 001 y el mismo número de segmentos que contienen *henua*. Se obtienen cinco líneas en D1 y seis en D2. Emparejar las referencias por orden. Si se piden inmediatamente antes las terminaciones 4 o 6 de las nueve familias de cuerpo comparable de la figura 4a de Pozdniakov, quedan solo estos dos lugares de Er5. Son también los únicos 204 o 206 en un grupo anterior a otro con 001, incluso antes de filtrar por el número de palabras.

| Orden | 001 / *henua* | Grupo anterior | Segmento anterior |
|---|---|---|---|
| 1 | G2 / W2 | G1 · **204s** | W1 · *tagata oho* |
| 2 | G12 / W12 | G11 · 205s | W11 · *koia ra* |
| 3 | G19 / W18 | G18 · 005 | W17 · *te hau tea* |
| 4 | G29 / W30 | G28 · **206s** | W29 · *tagata rima oho* |

[Transcripción impresa de Er5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=65) · [Recitado, Keiti V, pp. 196–197](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28). Incluso el sufijo s se mantiene en las dos figuras del contraste. El primer caso empieza la línea y enseguida sigue 005 en G3 frente a *te hau tea* en W3. En el cuarto, 200.022 en G27 y 001 en G29 rodean 206s. *Hokohuki* en W28 y *henua* en W30 rodean la expresión con *rima*. Solo hay una ventana en Er5 con cada uno de esos dos marcos a distancia dos.

## Lo que cambia y lo que se conserva

Las expresiones contienen la misma referencia a persona y el mismo verbo de movimiento. La mano puede hacerse explícita sin cambiar el verbo. La sintaxis deja abierta la posibilidad de que en el segundo caso sea la mano lo que se mueve. Se conserva además la posibilidad de que Metoro describa un detalle especialmente visible al intuir la escena.

El par recuerda a [Br7, 384](relevo386.md), con *tagata oho*, y [Aa8, 386](marcos386.md), con *tagata rima oho*. Los cuatro ejemplos se reconocieron al estudiar sus contextos. En Er5 cambian las palabras vecinas, y los otros 204s de G4 y G7 se sitúan junto a *hanaga hia* si se mantienen las referencias 005. Por ello no se propone traducir todo 204 como «ir». Tampoco se puede generalizar aún que el final 6 exija *rima*. El examen decisivo de esa posibilidad requiere excluir los cuatro ejemplos.

La comprobación inversa en las 83 líneas encuentra solo tres segmentos que contienen las secuencias exactas *tagata oho* o *tagata rima oho* y van seguidos de un segmento que contiene *henua*. Son los dos de Er5 y Aa8 W10. Esta condición deja fuera Br7, donde *henua* viene antes. No son tres repeticiones de una misma oración.

Repetir con `node cotejo/keitiGesto.js --verificar`.
