# En Bv9 falla la cuarta referencia del paralelo con Bv8

**B181 · 27 de diciembre de 2026** · [Regla](bordesBv8.md) · [Programa](paraleloBv9.js) · [Todas las posiciones distintas con ejemplos](paraleloBv9.json)

Solo dos lugares de las matrices con voz presentan el marco fijado en B180. El [impreso, p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7) conserva detalles que se pierden al comparar cifras.

| Línea | Izquierda | Interior | Grupo que acaba en 009 | Derecha |
|---|---|---|---|---|
| Bv8 | 45.9.37 – 10.1f | 522f | 381.9 | 260.1 – 4.711 |
| Bv9 | 45.9.37 – 10.1 | 44f – 522f | 45.61.9 | 260.1 – 4.711 |

Se colocan de uno a tres segmentos por grupo en orden. Se obliga a que el primero contenga *ragi*, el segundo *henua*, el que termina en 009 otra vez *ragi* y el 260.001 otra vez *henua*. La expresión con la palabra buscada no puntúa. El último 004.711 identifica el pasaje gráfico y queda sin restricción oral. No se descompone cada grupo en dibujos más pequeños.

| Condición | [Bv8](https://kohaumotu.org/rongorongo_org/metoro/bv08.html) | [Bv9](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=12) |
|---|---|---|
| Cuatro referencias | W13, 16, 19 y 21. Hay 75 repartos, 60 incluyen W17 bajo 522. | Ningún reparto. |
| Se deja un grupo interior sin voz | 32 repartos. El único grupo que se puede omitir es 522. | Ningún reparto. |
| Solo las primeras tres, diagnóstico posterior | 39 repartos hasta el grupo terminado en 009, 30 incluyen W17 bajo 522. | W25, 28 y 33. De 111 repartos, 36 incluyen W30 bajo 522. |

**Por qué falla Bv9.** Después de W33 la siguiente *henua* está en W43. Dos grupos contiguos con hasta tres segmentos cada uno permiten una distancia máxima de cinco entre palabras ancladas. Aquí hay diez puestos de diferencia. Al retirar la cuarta referencia, 522 puede cubrir W30, donde se nombra *ariki* con *kava*, o quedar por completo en W31–32. En toda Bv9 falta *hanau*. La semejanza de las figuras no basta para elegir una de esas asignaciones.

**Qué cambia en Bv8.** El supuesto local de B180 cerraba 010.001 al acabar W16. Permitirle absorber W17 deja una posibilidad nueva para 522, solo W18. El conteo de repartos no es una probabilidad de traducción. En particular, los 60 repartos que incluyen W17 incluyen a la vez *hanau* y *ariki*. El [contraste fuera de Tahua](separarHanau.md) discrimina mejor estas dos voces que el paralelo por sí solo.

La comparación de Bv8 y Bv9 permite descartar una copia literal del mismo reparto de cuatro referencias bajo estas condiciones. Sigue abierta la lectura de 522f. No se ha situado un predicado de nacimiento frente a la terminación 076.

`node baston/paraleloBv9.js I.csv --verificar`
