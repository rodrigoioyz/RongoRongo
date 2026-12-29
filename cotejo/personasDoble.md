# B452 · ¿Dos figuras se pronuncian necesariamente *rua*?

29 de diciembre de 2026 · [Plan](planDoble.md) · [Código](personasDoble.js) · [Posiciones y controles](personasDoble.json)

**El propio comienzo de Aa5 da el mejor control.** W1 contiene *erua* y una forma escrita *agaagata* en el texto impreso consultado. A la izquierda del renglón hay dos 745, seguidos de 001. W2 contiene *i te henua*. Más adelante ante 200.200.011 no se recupera otra expresión equivalente al comienzo. Ver la [recitación XIII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20) y el [intervalo de B451](ordenDoble.md).

El contraste con [R205](../mamari/numerales.md) es deliberado. Allí se contaron rachas de **grupos** idénticos de cualquier signo. Aquí se siguen los **componentes** 200 incluso dentro de grupos y se verifica cómo acompañan las expresiones de personas en las 83 líneas. También se retiene la distinción de [R212](../mamari/diferenciaNumerales.md) entre *rua* y *erua*.

## Tres controles de Mamari

| Lugar | D1 | Voz candidata | Límite |
|---|---|---|---|
| [Ca4 G7](../mamari/lecturaCa.md#ca4) | 200.200.200 | W9, *e gagata hakaariki* | No se pronuncia tres en ese segmento. Si se emparejan 400 y 066 con W10 *manu* y W11 *te rau hei*, W9 queda justo antes. |
| [Ca9 G27](../mamari/lecturaCa.md#ca9) | 200.200.205 | W26, *etoru gagata hakaariki kia raua* | Ambos son finales de línea. Hay dos 200 y además 205. D2 solo conserva 200. |
| [Ca13 G11](../mamari/lecturaCa.md#ca13) | 200.200.200.? | W10, *e toru gagata* y tres expresiones con *tuhuga* | Propuesta por orden y contenido. No es un emparejamiento forzado. En D2 solo el primer 200 se identifica en el grupo. |

En las 83 líneas, los únicos dos segmentos con el código de *hakaariki* 668 son los de Ca4 y Ca9. Comparten la expresión con *gagata*, no el numeral, y el componente 011 está ausente de esos dos grupos. Los dos segmentos con 336 o 348 y 104 o 245 son Ca9 W26 y Ca13 W10. Los de 8 o 345 junto con 104 o 245 son Aa5 W1, Ab2 W38 y Ab3 W103. Las cifras 104 y 245 distinguen formas orales en la matriz. Se seleccionaron por su aparición en los ejemplos, sin equiparar automáticamente sus formas históricas.

Los dos 200 contiguos de Bv1 G12–13 en grupos separados no tienen ninguna de las cuatro etiquetas numerales en su línea. Por tanto, ni dos 200 garantizan *rua* en el recitado ni *erua* exige la ligadura de Aa5. La posible referencia a un conjunto de personas no decide por sí sola si se está contando, describiendo o nombrando.

## ¿Y si las dos figuras representan la unión?

La voz numerada 390 de W37, *piripiri*, se encuentra también en Aa6 W45 y Bv10 W14. Ninguna de las otras dos líneas tiene 200.200.011. No hay una segunda instancia del grupo con voz que permita decidir si el contacto entre las figuras motivó esa palabra. No asignamos el sentido de «unidos» a las rayas.

Verificación desde la raíz con `node cotejo/personasDoble.js --verificar`. El archivo distingue las dos matrices y conserva las menciones lejanas y las ausencias.
