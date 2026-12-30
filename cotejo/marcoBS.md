# B559 · Localizar el cambio 574s/576s sin utilizar ninguna de las dos figuras

29 de diciembre de 2026 · [Código](marcoBS.js) · [Resultados](marcoBS.json) · [Plan](planCuerpos.md)

**Al ocultar el pasaje completo entre 060 y 001 solo se recuperan los dos lugares buscados si se exigen los anclajes exteriores.** En ambas versiones la primera figura conserva el adorno del codo y el 003. En la siguiente figura compartida se conserva además la mano. Hay dos componentes intercalados en Aruku Kurenga.

Este paralelo de Aruku Kurenga y la Gran Washington estaba documentado. Véanse [Barthel, 1958, Bv4, p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=59) y [Sa5, p. 79](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=89), y P. Horley (2013), *The large rongorongo tablet from the collections of the Smithsonian Institution, Washington, D.C.*, Rapa Nui Journal 27(1), 37–61, fig. 12 y p. 58, [texto](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...). La prueba propia comprueba la selectividad de los signos externos en las dos matrices. Los anclajes se eligieron conociendo ambos lugares.

## Qué se buscó

Aplanar cada línea a componentes sin atravesar signos desconocidos. Buscar 060 y 001 con 2 a 9 componentes intermedios *cualesquiera*. A la izquierda de ese 060 exigir 022–600 con hasta dos componentes de separación y, antes de estos, 060–755 con hasta dos intermedios. A la derecha del 001 buscar 005 con cero a cinco intermedios y luego 001 con cero a dos. Los componentes contiguos no tienen que estar unidos en el mismo grupo. Se cuentan intervalos entre los dos límites interiores.

| Condición adicional a 060 … 001 | D1 | D2 |
|---|---:|---:|
| Ninguna | 21 | 24 |
| Solo los dos pares de la izquierda | 3 | 3 |
| Solo 005 y 001 a la derecha | 3 | 3 |
| Ambos lados sin exigir el primer 060–755 | 2 | 2 |
| Ambos lados completos | 2 | 2 |

## Lo que se recupera

| D1 | Tras 060 | Solo en B | Figura compartida | Continuación |
|---|---|---|---|---|
| Bv4 G20–23 | 574s.003 | 204s – V054 | 306s.003 | 001.006 – 009.006 – 005.006 – 001 |
| Sa5 G34–35 | 576s.003 | — | 306s.003 | 001 – 089a – 005 – 001 |

En D2 las ubicaciones son Bb4 G20–22 y Sb6 G35–36. En B se unen 204 y 054 en un grupo. El orden de componentes se mantiene. Se muestran las letras del [registro detallado](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) y la V de 054 del impreso, ausente en ese registro. *s* representa un adorno que cuelga del codo según [Barthel, pp. 40–42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=50). Ni la letra ni 003 bastan para decidir qué mano corresponde.

**Hay tres fenómenos distintos.** La sustitución 574s/576s conserva el acompañante 003. El 306s.003 común conserva su forma en ambas piezas, a distinta distancia del primer grupo. Después aparecen tres 006 explícitos en B sin contrapartida en S, como observó Horley. Además cambia 009 frente a 089a. El pasaje permite comparar la función de las variantes gráficas. No permite atribuir toda la diferencia a la mano ni decidir cuál de los dos textos es anterior. Solo se dispone de voz para B.

Ejecutar `node cotejo/marcoBS.js --verificar`. El JSON incluye la agrupación de cada edición y las líneas que sobreviven al usar un único lado.
