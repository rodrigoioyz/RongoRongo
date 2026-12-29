# B536 · ¿La forma de la mano permite anticipar una palabra fuera de los ejemplos iniciales?

29 de diciembre de 2026 · [Programa](verbosGesto.js) · [Datos, radios y diferencias por línea](verbosGesto.json) · [Origen de la predicción](rimaGesto.md)

**La aparente preferencia de la mano 6 por *oho* desaparece al comparar el mismo cuerpo dentro del mismo renglón.** Para *rima* queda un solo ejemplo capaz de producir la diferencia. Es Bv9.

## Selección y medida

Se excluyen las cinco líneas con *tagata rima oho*, Br4 y Br7. En las 76 restantes se toman las nueve parejas de la figura 4a de Pozdniakov con el mismo cuerpo. En cada posición se busca una palabra específica hasta dos segmentos a cada lado del centro proporcional. También se guardan los márgenes de cero, uno y tres. Se cuenta cada componente que tiene la palabra cerca, de modo que una sola frase puede contribuir varias veces. Los códigos de palabras no son los números de los signos. Se usan las formas codificadas, sin extenderlas a posibles sinónimos.

| Palabra | Todas las figuras, D1 · 4 frente a 6 | Todas, D2 · 4 frente a 6 | Mismo cuerpo y línea, D1 | Mismo cuerpo y línea, D2 |
|---|---|---|---|---|
| *rima* | 5/47 frente a 12/77 | 5/48 frente a 10/77 | 0/11 frente a 1/8 | 0/11 frente a 1/8 |
| *oho* | 7/47 frente a 20/77 | 9/48 frente a 22/77 | 1/11 frente a 0/8 | 1/11 frente a 1/8 |
| *moe* | 7/47 frente a 10/77 | 8/48 frente a 11/77 | 1/11 frente a 1/8 | 1/11 frente a 1/8 |
| *mau* | 4/47 frente a 11/77 | 4/48 frente a 13/77 | 0/11 frente a 1/8 | 0/11 frente a 1/8 |
| *rutu* o *rutua* | 0/47 frente a 0/77 | 0/48 frente a 0/77 | 0/11 frente a 0/8 | 0/11 frente a 0/8 |

Solo quedan cinco estratos con las dos manos en el mismo cuerpo y la misma línea. Son 304/306 en Bv9, 254/256 en Ab3, Aa4 y Aa7, y 204/206 en Er6. **Ninguna línea con voz contiene las dos formas 384 y 386 juntas.** Las comparaciones directas del mismo cuerpo y línea se hacen por analogía con las otras figuras.

Al dar el mismo peso a cada estrato, la tasa de *oho* con 6 menos la tasa con 4 es −0,10 y −0,05 a dos segmentos. Solo Aa7 aporta diferencia. Para *rima* y *mau* resulta +0,20 en ambas matrices, enteramente por una misma frase de Bv9. No se deben sumar como dos éxitos. A distancia cero, incluso esa ventaja se pierde en D1.

## Alcance lingüístico

[Barthel, p. 207](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=39) documenta *moe* en las dos formas sentadas, además de otras. [Krupa, 1972, p. 21](https://orient.sav.sk/wp-content/uploads/aas/1972.pdf#page=20) explica que las propuestas de ofrecer y marcar el ritmo se solapaban para ambas manos. La ausencia de una forma oral literal no permite descartar una paráfrasis de Metoro. Los resultados no demuestran que el gesto carezca de significado. Impiden utilizar estos verbos como distinción fiable de las dos variantes.

Repetir con `node cotejo/verbosGesto.js --verificar`.
