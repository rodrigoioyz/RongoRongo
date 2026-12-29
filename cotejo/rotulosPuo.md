# B572 · Misma figura, mismo título y una descripción adicional

29 de diciembre de 2026 · [Cálculo](rotulosPuo.js) · [Todas las repeticiones](rotulosPuo.json) · [Mamari Cb13, transcripción](../mamari/lecturaCb.md#cb13)

**En Cb13 se repite tres veces 522f. Metoro dice *ariki* las tres veces y solo en la segunda añade *puo haú*.** La marca de mano registrada es la misma en las tres posiciones. Este es un control sobre la necesidad de mencionar el tocado cuando se mantiene la clasificación detallada.

| Grupo y segmento | Rótulo en la edición con letras | Recitado |
|---|---|---|
| G1 y W1 | 522f | *te ariki* |
| G7 y W7 | 522f | *te ariki puo haú* |
| G12 y W12 | 522f | *te ariki* |

Las dos ediciones conservan esa sucesión. Entre las 83 líneas es la única con al menos dos grupos 522 simples e igual número de segmentos con *ariki*. Se mantuvo el orden de las ocurrencias. La segunda se sitúa también por la distribución de 086 y *vero* [en B567](anclasPuo.md). La posición ordinal de grupo y segmento coincide aquí por observación, sin asumir que ocurra en otros textos. La palabra *ariki* ante 522 tiene antecedentes en [R040](../iteraciones/hitos.md#r040), [B12](../baston/ariki530.md) y [B178](../baston/separarHanau.md). Aquí interesa qué parte de la expresión se conserva cuando se repite el rótulo con todas sus letras.

## ¿Es obligatoria la mención en otros casos con idéntico rótulo?

Se buscó en las líneas recitadas del [registro gráfico detallado](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) cada grupo completo de los nueve casos estables de [B570](manoPuo.md). Se conserva la unión, la orientación y las letras. Solo se omiten ceros iniciales y la marca final de línea. Para un control negativo se exige que no haya *puo* en **ningún lugar** de la línea, evitando depender de la proyección de W.

| Grupo | Ocurrencias en las 83 líneas | En líneas sin *puo* |
|---|---:|---:|
| 574s.003, 524afs, 530.070, 520f, 562 y 526y | Una cada uno | 0 |
| 566s | 2 | 1 |
| 570.084 | 2 | 0 |
| 522f | 12 | 8 |

Los seis grupos únicos se escogieron por su coincidencia inicial. No ofrecen un segundo ensayo. **566s** da un contraste entre piezas. En Ev7 se encuentra al final de la recitación junto a *tagata puo pouo*, mientras que en Ab2 no se pronuncia *puo* en todo el renglón. En Br7 se repite 570.084 con una sola mención de la palabra. No se cuentan dos aciertos.

La conclusión concierne al rótulo gráfico y a la voz de Metoro. Letras idénticas no demuestran que cada trazo de los originales sea idéntico. Una expresión facultativa en su recitación, un detalle que no se transcribió o una diferencia de contexto siguen siendo explicaciones posibles. Ni *puo* ni *haú* quedan establecidos como parte obligatoria del valor de 522f.

Ejecutar `node cotejo/rotulosPuo.js --verificar`. El campo *posiciones* sigue el orden del registro con letras. En Ev7 va en sentido contrario al de las posiciones de voz.
