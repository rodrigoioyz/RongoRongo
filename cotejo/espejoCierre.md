# B464 · La secuencia inversa de Ab8, localizada por las dos menciones de *nuku*

29 de diciembre de 2026 · [Pregunta](planCierre.md) · [Programa](espejoCierre.js) · [Todos los pares y repartos](espejoCierre.json)

En el reverso de la misma tablilla hay **002a – 001.010**. En Aa5 el orden es **011.010 – 002a**. La terminación 010 y la forma de 002 se conservan. Cambian el orden y el rayado. [B456](segundoDoble.md) ya había identificado Ab8 como línea con 001.010 y sin el mismo par de palabras de Aa5. Aquí se intenta localizar lo que sí se dijo en Ab8.

## Localización desde la derecha

[Barthel, apartado d, voz *nuku*](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=38) reúne bajo esa voz los signos 093, 095 y 096. En Ab8 hay una única pareja adyacente de grupos de esa familia, 095c – 093. En las palabras hay un único par contiguo de segmentos con *nuku*, W41 y W42. Si se corresponden y si cada grupo recibe voz en orden, la expresión que termina en W40 queda en **001.010**, antes de las dos figuras.

| Lugar | D1 | D2 | [Ab8 en la recitación VIII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=17) |
|---|---|---|---|
| Ave 600 | G33 | G33 | W35 con *manu* es un candidato. También se ensaya W32. |
| 002a | G36 | G37 | W39 *maitaki* si el grupo siguiente solo recibe W40 |
| 001.010 | G37 | G38 | W40 *ko te henua ma te hua* |
| 095c – 093 | G38–39 | G39–40 | W41–42 *ko te nuku mata – ko te nuku nui* |

La prueba de pares en las 83 líneas da ocho líneas con pareja gráfica en D1, de las que cinco tienen también pareja oral. En D2 son cuatro de seis. En Cb8 hay pareja oral sin gráfica en ambas. La referencia es útil y falible. No se usa *henua*, *maitaki* ni *hokohuki* para buscar el par. La selección de este pasaje es retrospectiva.

## Qué depende del reparto

Se toma el 600 simple más cercano por la izquierda y se ensayan todas las menciones de *manu* anteriores a W41. Se admiten de uno a tres segmentos consecutivos por grupo interior y, por separado, exactamente una omisión. Solo W32 y W35 permiten cubrir el espacio.

| 600 asociado a | Edición | Repartos sin omitir | W40 en 001.010 | Además W39 en 002a | Con una omisión, W40 en 001.010 |
|---|---|---:|---:|---:|---:|
| W32 | D1 | 19 | 19 | 6 | 9/12 |
| W32 | D2 | 30 | 30 | 16 | 76/95 |
| W35 | D1 | 4 | 4 | 3 | 18/24 |
| W35 | D2 | 1 | 1 | 1 | 16/20 |

El resultado sin omisiones para W40 **se sigue del límite derecho**, no de 54 observaciones independientes. La tabla permite ver el coste de quitar esa condición. La referencia a W35 tiene otra ventaja. [B456](segundoDoble.md) señala que W34–36 sigue el orden de las figuras 008 – 600 – 001. En D1 el grupo 009a:044ax sigue unido y en D2 se separa.

## Qué cambia para Aa5

La comparación ofrece un caso favorable a que una barra con 010 evocara *henua*. En Ab8 la misma expresión contiene *hua* y en toda la línea falta el código 176 de *hokohuki*. En Aa5, *no te henua* y *te hokohuki* ocupan **dos** segmentos. Queda abierta la posibilidad de que sean denominaciones distintas para dibujos semejantes. No se puede fijar 010 = *hua* ni traducir ambas combinaciones igual.

Reproducción con `node cotejo/espejoCierre.js --verificar`. La voz procede de un mismo recitador y los dos repartos editoriales no son dos pruebas históricas.
