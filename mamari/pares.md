# R053 · 670 y moe en tres tablillas distintas de Mamari

[Condiciones de R052](moe.md) · [Programa](pares.js) · [Resultados y emparejamientos](pares.json)

**La asociación se mantiene en las tres tablillas** al contar como máximo una vez cada mención de *moe* y excluir Mamari completa. En las 55 líneas restantes se observan 16 pares en D1 y 15 en D2. El control de desplazamiento de la voz da promedios de 7,15 y 7,32. Son dos transcripciones relacionadas de las mismas piezas.

| Tablilla | Líneas | D1 observados / grupos | D1 esperados | D2 observados / grupos | D2 esperados |
|---|---:|---:|---:|---:|---:|
| A · Tahua | 16 | 6/14 | 2,98 | 6/14 | 3,04 |
| B · Aruku Kurenga | 22 | 3/7 | 1,61 | 3/7 | 1,61 |
| E · Keiti | 17 | 7/17 | 2,56 | 6/17 | 2,66 |
| Total | 55 | 16/38 | 7,15 | 15/38 | 7,32 |
| E al excluir Er7 | 16 | 4/12 | 1,47 | 3/12 | 1,53 |

El último renglón es un control adicional. Er7 acumula cinco grupos con 670 en D1. El máximo baja a tres pares al impedir que varias figuras compartan una unidad oral. El exceso persiste aunque se descarte la línea completa.

## Qué aporta el contraste

[Barthel (1958, pp. 206–207)](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=39) ya relacionaba 670 con *moe* en las explicaciones de Metoro y documentaba otros signos que evocaban la misma palabra. Aquí se mide si se conserva la proximidad al retirar la tablilla que motivó la pregunta y al impedir coincidencias duplicadas. Se verifica una asociación en el comportamiento del recitador. Más de la mitad de los grupos quedan sin pareja en este ensayo. No se establece que 670 signifique «dormir» en la escritura.

Ejecutar `node mamari/pares.js`. Para cada línea se elige el número máximo de pares ordenados dentro de un margen de 0,08 de longitud relativa. En caso de empate se guarda una solución, sin atribuirle prioridad filológica. El control vuelve a optimizar en cada desplazamiento circular de los segmentos orales. Las medias no son probabilidades de que una traducción sea correcta.

## Predicción para R054

¿Es específica la asociación con cada parte del estribillo? Mantener las 55 líneas de A, B y E y el emparejamiento de R053. Comparar 670, 008 y 711 con las tres palabras *moe*, *ahi* e *ika*. La hipótesis conjunta asigna por orden 670 a *moe*, 008 a *ahi* y 711 a *ika*. Para cada signo se exige que su palabra predicha supere a las otras dos en exceso de pares sobre la media del control y que el exceso sea positivo en ambas ediciones. Se requieren cinco grupos en dos tablillas por signo como mínimo. Para 670 y *moe* se reutilizará R053. No se sustituirá 711 por otros peces ni se ampliará la ventana ante resultados desfavorables. Es una comparación de especificidad entre estas tres alternativas y se conocen ya las coincidencias de R053.
