# B462 · Predecir los 002 de Aa5 por su variante, sin fijar los dos límites

29 de diciembre de 2026 · [Plan](planCierre.md) · [Programa](variantesCierre.js) · [Todas las exclusiones](variantesCierre.json)

**En Aa5 la regla ajustada con las otras quince líneas selecciona G10, G12, G40 y G47.** Bajo emparejamiento en orden, las últimas dos posiciones recuperan W39 y W47 sin usar *henua*, *piripiri*, la lista de plantas ni la ubicación de 011. La predicción pierde su unicidad al retirar también Aa6.

## Criterio

En las 16 líneas de Tahua se distinguen ocho formas de 002 en [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Se cuentan componentes incluso dentro de grupos. Se prueban los 256 subconjuntos, incluido el vacío. Al ocultar una línea se eligen, con las demás, los subconjuntos que minimizan la suma de diferencias absolutas entre el número de componentes seleccionados y el número de segmentos con el código oral 47. Se conservan todos los empates. Es una prueba retrospectiva de recuentos. La regla no ve distancias ni posiciones de W y no impone que cada 002 tenga voz.

| Línea oculta | Componentes seleccionados por la regla | Segmentos con *maitaki* observados después |
|---|---|---|
| [Aa5](https://kohaumotu.org/rongorongo_org/a/aa05.html) | 002d en G10 y G12, 002a en G40 y G47 | W9, W11, W39 y W47 |
| [Aa6](https://kohaumotu.org/rongorongo_org/a/aa06.html) | 002a en G35 y en 200.002a de G36, además de G72 | W39, W41 y W74 |

Las dos exclusiones por separado producen la misma solución única, 002V, 002Va, 002a y 002d. En ambos casos se descarta 002Vc. En Aa5 está al inicio en G7 y en Aa6 al final en G86. No es lícito tratar las dos pruebas como independientes.

## La diferencia entre Aa5 y Aa6

En Aa6 los componentes **430.430y – 002a – 200.002a** dejan exactamente un 200 entre los dos 002a. La recitación de [Tahua, sección XIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=21) tiene una expresión con *piri* en W38. Luego aparecen *ma te maitaki*, *ko to tagata* y *mai te maitaki*. Si el orden es el correcto, el término repetido acompaña a los dos 002a a ambos lados de una persona, aunque el dibujo del segundo se une al brazo y el primero queda separado. Véanse [las distancias](trazoCierre.md) y [los demás pares orales](vozCierre.md).

En Aa5 los mismos dos 002a se encuentran después de grupos diferentes. La lectura con *maitaki* puede repetirse sin necesidad de atribuirle el sentido de «unir». No determina si el primero cierra la cláusula anterior.

## Intentos de invalidar la regla

- Al retirar **a la vez** Aa5 y Aa6 desaparecen todos los 002Vc de los datos de ajuste. Incluirlos o excluirlos empata. Se obtienen cuatro o cinco posiciones en Aa5 y tres o cuatro en Aa6. Los dos 002a de interés siguen seleccionados, pero el emparejamiento en orden ya no es automático.
- Al minimizar la cantidad de líneas equivocadas, dando el mismo coste a un error de uno y de doce, Aa5 admite dos o cuatro posiciones. G40 y G47 se conservan en todas.
- En la validación línea por línea solo hay **7/16 recuentos inequívocos correctos** por diferencia absoluta y 8/16 por líneas equivocadas. Contar todo 002 sin seleccionar variantes acierta 8/16. Las reglas incluyen el acierto trivial de Aa2, sin signos ni menciones. No hay superioridad general en número de líneas acertadas. En Ab8 la regla principal predice cuatro frente a tres menciones.

[Barthel, apartado b](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=35) ya recoge varias denominaciones de 002. Los sufijos de la matriz son decisiones editoriales y no equivalen automáticamente a esas palabras.

Reproducción con `node cotejo/variantesCierre.js DATOS --verificar`, con tablets.json en DATOS. D1 sirve para verificar la cantidad de grupos de cada línea. La prueba se restringe a Tahua para no confundir diferentes convenciones de transcripción.
