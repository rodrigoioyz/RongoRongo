# R049 · ¿Aparece la misma escritura en Tahua?

La hipótesis registrada en [R048](resultado.md) falla en los **tres casos**. En las dos transcripciones de Tahua se vuelve a oír la secuencia breve, pero en ninguna de estas tres líneas aparece 711. Tampoco reaparece la pareja 670 y 711 en el orden y la distancia fijados. Los ceros no dependen del margen elegido para localizar el pasaje.

| Línea | Segmentos con *ahi* y después *ika* | Grupos examinados D1 / D2 | Pares gráficos en la ventana | Posiciones de control con el par |
|---|---|---|---|---|
| Aa3 | 55–56 | 45–56 / 45–56 | 0 / 0 | 0 de 82 |
| Aa4 | 57–58 | 45–57 / 45–57 | 0 / 0 | 0 de 93 |
| Aa5 | 70–71 | 58–71 / 56–69 | 0 / 0 | 0 de 92 |

En Aa5 existe 670 fuera de la ventana. Es alcanzable desde 15 de los 92 centros posibles sin que aparezca 711. Los controles incluyen las posiciones seleccionadas. Ambas ediciones coinciden en los recuentos. Las lagunas de D1 se conservan como 0. La prueba describe las transcripciones.

**Decisión.** Descartar la predicción del par de signos a partir de esas dos palabras. Una fórmula oral puede acompañar distintas secuencias gráficas. La falta de 711 en estas líneas tampoco permite afirmar que las imágenes de pez de Mamari nunca evocaran *ika*.

[Programa](tahua.js) · [Resultados por línea y edición](tahua.json). Ejecutar `node mamari/tahua.js` con Node.js 18 o posterior.

## Contraste R050 fijado antes de consultar la palabra precedente en Tahua

En Ca7 las unidades W5, W16 y W26 contienen *moe*. Las tres anteceden al par de R048. La coincidencia permite proponer un límite de frase oral de tres segmentos consecutivos. La función de esta prueba es distinguir dos recitados que el par breve confunde, sin intentar otra asignación aislada del glifo 041.

- Se han leído Ca6–Ca8. En Ca6 se espera una coincidencia de *moe* → *ahi* → *ika* y en Ca8 una de sus tres parejas. Son datos de construcción.
- Predicción sobre Tahua. En ninguno de los tres pasajes seleccionados en R048 debería haber *moe* en el segmento que precede a *ahi*. Una sola aparición refuta esa separación perfecta. Usar el índice oral 109, que ya identifica *moe* en el programa de la fórmula 080.
- Contar en las 83 líneas, sin cruzar márgenes. Comparar la reducción de falsos positivos y la pérdida de casos en Ca6–Ca8 al exigir la tercera palabra. Evaluar también la singularidad del orden mediante las seis permutaciones de las tres palabras en tres segmentos sucesivos. Cada segmento puede contener otras palabras. Una unidad que contiene dos palabras no puede cubrir dos posiciones.
- No confundir la clasificación del recitado de una persona con la lectura de los signos. Aunque funcione, no se inferirá que 041 significa *moe*.
