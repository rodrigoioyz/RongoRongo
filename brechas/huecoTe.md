# B934 · Predecir la palabra final manteniendo todo el marco oral

[Programa](huecoTe.cjs) · [Opciones en contraste](opcionesTe.tsv) · [Resultados condicionados](huecoTe.tsv) · [Sin exigir que exista la palabra](abiertosTe.tsv) · [Una elección por línea](elegidasTe.tsv) · [Sensibilidad](lineasTe.tsv)

Se busca la posición de *henua* o *fenua* en el recitado a partir de la barra marcada. La aplicación es retrospectiva y no presupone que una barra siempre designe tierra. [B431](../cotejo/rangoHenua.md) estudió cuál era la palabra más característica de un lado de una referencia. [B444](../cotejo/vocabularioOnce.md) comparó el vocabulario de ambas clases. Aquí se conserva toda la frase anterior a una palabra final desconocida.

## Regla abierta

1. Usar W transcritos que acaban en *te* y una palabra. Ocultar esa última palabra. Agrupar los W de una misma línea con **exactamente el mismo comienzo completo**, con al menos dos opciones. No filtrar según la presencia de la respuesta.
2. Elegir el puesto más próximo al centro de una barra marcada si queda a dos W o menos. Registrar todos los empates. Para no contar cinco veces Aa2 se ensaya también una sola elección por línea, priorizando distancia menor, más opciones y orden alfabético del prefijo. Esta reducción se adoptó tras examinar los primeros resultados.
3. Abrir las respuestas. Comparar con una elección uniforme dentro de cada prefijo, con probabilidad de acierto igual a su fracción de respuestas objetivo. Se calcula la cola superior de la suma de Bernoulli independientes por línea. Es una referencia exploratoria. La posición de las fórmulas y la dependencia entre líneas no se modelan.

| Registro | Aciertos, una elección por línea | Esperados | Cola |
|---|---:|---:|---:|
| RRC | 11/18 | 5,94 | 0,00265 |
| T | 9/17 | 4,83 | 0,00861 |
| D1 | 9/17 | 4,83 | 0,00861 |
| D2 | 10/16 | 5,69 | 0,00755 |

Las 11 respuestas correctas de RRC son *henua*. Las siete equivocaciones son *hipu* en Aa3, *manu* en Aa6, *rei* en Aa8, *tagata* en Ab2, *hatuhuri* en Ab3, *ura* en Ab8 y *marama* en Br7. En cuatro de las 18 líneas el conjunto escogido no contiene *henua*. Ca9 no entra. El éxito de Bv6 es trivial porque todas las opciones son *henua*. Si se admiten todos los prefijos, hay 15 aciertos en 29 elecciones y una expectativa de 7,34, con posible reutilización de barras. Al quitar prefijos con *ki* antes de escoger la única pregunta de cada línea, quedan 9/15 frente a 4,22.

## Control con respuesta disponible

Si se exige que haya al menos una respuesta correcta y una incorrecta, las marcadas de RRC localizan 14 de 18 prefijos en 13 líneas. Se esperan 6,34. Se mantiene 14/18 al retirar los compuestos con mano. La columna final del análisis alternativo conserva solo el tramo final del prefijo. El límite 999 deja actuar al candidato más cercano sin umbral. En opcionesTe la distancia d corresponde a cada opción y en abiertosTe a la ganadora.

Este resultado mide localización entre candidatos que comparten *te*. No es una tasa de desciframiento ni una prueba de que la marca supere a 001. Las condiciones disponibles para L y 050 en la tabla condicionada son distintas y no deben compararse sus tasas brutas.
