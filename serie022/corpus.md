# R201 · Auditoría del corpus y búsqueda de listas

23 de diciembre de 2026 · [Origen y huella del CSV](plan.md) · [Programa](listas.js) · [Resultados numéricos](listas.json)

## Qué se recuperó

La copia de trabajo del [Rapa Nui Corpus](https://rapanui.polycorpora.org/) reproduce 95 identificadores de página y 3047 filas en el orden de sus tablas. La cifra describe la edición web. Los siguientes recuentos se refieren a unidades distintas.

| Unidad | Cantidad | Decisión |
|---|---:|---|
| Filas conservadas | 3047 | Conservar incluso las divisiones internas y la numeración repetida |
| Filas numeradas con contenido en la columna rapanui | 3032 | Apartar 13 separadores, una fila vacía y una continuación en español |
| Conjuntos de filas distintos | 94 | Dos títulos conducen al mismo contenido |
| Filas con contenido tras retirar una copia | 2960 | Usar una vez cada tabla idéntica |
| Páginas de análisis fuera del manual escolar | 89 | Separar las cinco páginas de Vives Solar |

En el [índice de Métraux](https://rapanui.polycorpora.org/ethnology) aparecen dos títulos distintos para [ethnology02](https://rapanui.polycorpora.org/ethnology02) y [ethnology03](https://rapanui.polycorpora.org/ethnology03). Al abrirlas, ambas muestran el relato del enfrentamiento con Oroi. Sus 72 filas coinciden una por una en número, rapanui y traducciones. Se conservaron los títulos del índice y ambas URL en el CSV. El texto sobre el conflicto entre orejas largas y cortas **no se recuperó bajo el tercer enlace**. El análisis principal retiene la página 02. La igualdad de estas dos páginas no descarta que otros relatos compartan fragmentos o fuentes.

## Prueba de repetición

Se busca una secuencia de una o dos palabras que reaparezca al menos ocho veces consecutivas con una continuación inmediata distinta cada vez. Se registran también umbrales de cuatro y cinco. «Consecutivas» se refiere a las apariciones de la misma fórmula. No se permite omitir una aparición intermedia para mejorar el resultado. El mínimo entre inicios es la longitud del prefijo más una palabra. Los máximos son 6, 12 y 20 palabras.

La búsqueda pasa a minúsculas, retira diacríticos y apóstrofos, convierte ŋ en ng y separa secuencias de letras en signos de puntuación y guiones. Es una normalización para contar. Puede juntar formas lingüísticamente distintas. Las filas originales conservan sus grafías. No se cruzan fronteras de página, separadores ni filas sin texto. Se repite el cálculo sin cruzar ninguna fila.

## Cuántos documentos alcanzan ocho continuaciones

| Longitud de la fórmula | Distancia máxima | Con ambas páginas, sobre 90 | Una sola copia, sobre 89 | Una sola copia y sin cambiar de fila, sobre 89 |
|---|---:|---:|---:|---:|
| Una palabra | 6 | 25 | 24 | 7 |
| Una palabra | 12 | 59 | 58 | 10 |
| Una palabra | 20 | 70 | 69 | 10 |
| Dos palabras | 6 | 1 | 1 | 1 |
| Dos palabras | 12 | 2 | 2 | 2 |
| Dos palabras | 20 | 4 | 4 | 2 |

Cada documento cuenta como máximo una vez en cada prueba. Con distancia 6 o 12, las únicas fórmulas de una palabra que pasan el filtro fuera del manual son *a*, *he*, *ki* y *te*. A distancia 20 se añaden *era*, *ka*, *mai* y *toa*. El manual escolar se analiza aparte. Su mejor serie breve alcanza 18 con *virerahi* al permitir varias filas y desaparece al imponer una sola fila. La longitud es muy sensible al formato y a las palabras funcionales.

Los resultados sirven para localizar pasajes que merecen lectura. No son probabilidades de desciframiento. La revisión de los pasajes se documenta en R202.

## Reproducción

Desde la raíz, `node serie022/listas.js` ejecuta controles sintéticos de repetición, distancia, solapamiento, fronteras y duplicados. Para rehacer las 24 condiciones se usa `node serie022/listas.js ruta/al/corpus_rapanui.csv`. El programa acepta la copia de R198 por su huella. La comprobación pública no requiere el CSV. El recálculo de los totales reales sí lo requiere.

En el JSON, `k` es la longitud, `d` la distancia máxima y `porFila` impide cruzar filas. Los tríos de recuentos indican el número de páginas con al menos 4, 5 y 8 continuaciones. Las ubicaciones dan identificador, líneas de inicio y fin, ordinal de fila, posición inicial de la palabra normalizada en esa fila y longitud. Para una palabra se guardan los tres primeros resultados y para dos, todas las ventanas de ocho o más. Un máximo nulo indica ausencia de series de cuatro. Las ubicaciones no reproducen los relatos ni sus traducciones.
