# Tahua y el límite del control oral

**B364 · 28 de diciembre de 2026** · [Pregunta fijada en B363](puestoA.md) · [Programa](controlHetu.js) · [Posiciones y controles](controlHetu.json)

## Lo que ya se había propuesto

En [Barthel, p. 186](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=18) se encuentran *hetu*, *hetuu* y *hetu* en W21, W23 y W25 de Aa1. Una [tabla anterior de Tahua](https://www.helulf.se/Rongorongo/Objects/A/At93t3.htm) ya los sitúa en Aa1-18, 20 y 22, coordenadas que coinciden con D2. La primera fuente con letras cuenta 16, 18 y 20. El cuadro es un antecedente de la asignación, sin valor de segundo testimonio oral.

También [N. A. Butinov, *Decipherment of the Easter Island Script*, fig. 7](https://doi.org/10.33134/HUP-12-16) presenta [una división en diez y los tres pasajes](https://hup.fi/chapters/18/files/e358cfc7-72fe-499f-8c7e-eb294e9daab4.pdf#page=12). La extracción textual del cuadro da *hetu* en los tres y contiene errores de reconocimiento en otras palabras. No se atribuye la diferencia al informante. La identificación de tribus propuesta por el autor requiere pruebas que la coincidencia de los números de entradas no aporta.

El aporte de B363 es medir cuánto depende la asignación de que haya un contenido por entrada y se respeten las siete menciones de *tapamea*. Aquí se pregunta si el resultado con 551 y 552 tiene confirmación en otra línea.

## Las otras 82 líneas con voz

Hay 37 segmentos con una o ambas grafías de la palabra repartidos en 18 líneas. La búsqueda usa los códigos orales 184 y 427. En cambio, **no hay un solo grupo con 551 o 552 en esas líneas**. [R209](../serie022/variantes551.md) ya documentó las posiciones de 551 fuera de A. Los doce grupos legibles que recuperamos fuera de Aa1 pertenecen a H, P y Q, sin voz en la muestra. No aparece otro 552 legible en las tres versiones del inventario. Los doce no son doce fallos de predicción. Faltan los recitados con los cuales contrastarlos.

Como control secundario se toma cada grupo que contenga el componente numérico indicado, en cualquier posición, y se proyecta su centro como en [B354](rangoVoz.md). Se busca una mención a distancia de hasta dos segmentos, en el sentido de la escritura a la voz. La tabla cuenta grupos gráficos. Un grupo puede estar cerca de ambas palabras.

| Forma buscada fuera de Aa1 | Grupos | Con cualquiera en la misma línea D1 / D2 | Cerca de *hetu* D1 / D2 | Cerca de *hetuu* D1 / D2 | Cerca de cualquiera D1 / D2 |
|---|---:|---:|---:|---:|---:|
| 551 o 552 | 0 | — | — | — | — |
| 8 | 65 | 35 / 36 | 11 / 16 | 5 / 6 | 15 / 21 |
| 81 | 7 | 4 / 4 | 0 / 0 | 0 / 0 | 0 / 0 |
| 82 | 0 | — | — | — | — |

Las 15 y 21 proximidades de 8 corresponden a 15 y 19 posiciones de voz distintas. El cambio de inventario afecta el resultado. La semejanza local de [551d con 8.61 o 81.61](../serie022/variantes551.md) se da con **dos** componentes. No hay base para trasladar a esas combinaciones lo observado con 8 por separado. Tampoco para leer 13 como una estrella, un nombre de tribu o una palabra sugerida por *hetu mata*. En Aa1, 551 va directamente ante 22 en el puesto que se quería comparar. El signo 13 falta allí.

**Qué queda sin identificar.** La pregunta sobre el valor de 13 requiere distinguir el material que aporta 551 del que aporta el segundo signo en 551–13. La repetición de una palabra junto a un 551 sin 13 solo informa sobre el posible primer elemento. No hay una pareja de recitados que muestre qué palabra se añade al introducir 13.

Para reproducir el control, ejecutar `node baston/controlHetu.js I.csv tablets.json --verificar` desde la raíz.
