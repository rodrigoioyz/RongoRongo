# B791 · La elección de 006 o 064 se conserva en la mayoría de los paralelos estrictos

31 de diciembre de 2026 · [Protocolo previo](plan64.md) · [Programa](alternancias64.cjs) · [Frecuencias](puestos64.tsv) · [Contextos y localizadores](alternancias64.tsv) · [Controles](balance64.tsv) · [Registro](guia69.md)

**En T hay 19 contextos comparables y uno solo presenta ambas manos.** Es el contraste de G y K ante 132, ya recogido en [B672](../signo073/huecos.md). Entre las trece coincidencias internas a H, P y Q se conserva el número de la mano en las trece. Las versiones de un mismo pasaje pueden conservar hasta detalles del dibujo. Esta concordancia no prueba dos palabras distintas.

## Cómo se delimitó un lugar comparable

Se exigieron dos componentes numéricos idénticos antes y dos después, sin atravesar los límites definidos en [B790](plan64.md). Se admitieron sufijos diferentes, que se conservan en la tabla de ejemplos. Si una pieza tiene más de una aparición para el mismo marco se retira su contribución a ese marco. Solo se contó el marco una vez, aunque contenga tres testigos. El número de contrastes mide un cambio entre **dos manos explícitas**. No mide pérdida del brazo.

| Capa y filtro | Marcos con al menos dos piezas | Con ambas formas | Esperados según la pieza | Esperados según la pieza y la posición |
|---|---:|---:|---:|---:|
| T, todos | 19 | 1 | 8,27 | 7,54 |
| T, sin los antecedentes registrados | 15 | 0 | 7,70 | 7,04 |
| T, además sin otras manos entre los vecinos | 10 | 0 | 4,76 | 4,21 |
| D1, todos | 19 | 1 | 8,55 | 7,77 |
| D2, todos | 24 | 2 | 9,86 | 9,35 |
| D2, sin antecedentes ni manos vecinas | 13 | 1 | 6,62 | 6,13 |

En T, 13 de los 19 son internos a H/P/Q y cinco a G/K. **Solo uno** cruza familias diferentes. Br10:22 y Hr9:22 llevan 064 y 064a entre 063 → 004 y 670 → 700, con agrupación diferente. Con un solo caso de ese tipo no se puede generalizar a copias sin parentesco. T, D1 y D2 solapan objetos y lecturas. No se suman.

La diferencia adicional de D2 está en Pa4:52 y Ha5:10. Ahí T da 064a en ambos. El [listado](alternancias64.tsv) retiene las dos codificaciones. Al exigir solo un número por lado, T permite seis marcos mixtos de 44 y cuatro de 36 sin antecedentes. Qr8:2 y Pr7:58 presentan **005j.006 y 005j.064 antes de 007**. Requieren comprobar la continuidad de la línea y la mano en el dibujo.

## Dónde se escribe cada número en T

| Posición dentro del grupo editorial | 006 | 064 | Fracción de 064 |
|---|---:|---:|---:|
| Único componente | 65 | 8 | 11,0 % |
| Primero de varios | 74 | 9 | 10,8 % |
| Interior | 22 | 8 | 26,7 % |
| Último de varios | 140 | 91 | 39,4 % |
| Total | 301 | 116 | 27,8 % |

De los 116 ejemplos de 064, **91 terminan un compuesto**. También terminan un compuesto 140 ejemplos de 006. Es una preferencia agregada, no una regla de posición obligatoria. Falta controlar qué figura precede a la mano. La posición en la transcripción tampoco equivale a la posición dentro de una palabra.

## Cálculo y límites

En cada pieza se obtuvo la frecuencia de 064 entre todas sus manos explícitas válidas. El segundo control la obtuvo dentro de cada combinación de pieza y posición. En un marco con proporciones p₁, …, pₙ se calculó 1 − ∏pᵢ − ∏(1 − pᵢ). La suma da el número medio de marcos con ambas manos si los lugares se mantienen fijos y las etiquetas se redistribuyen de acuerdo con estas frecuencias. Se usa el inventario de cada capa para estimar las proporciones, sin volver a estimarlas al retirar marcos. El control sin manos entre vecinos evita que la propia etiqueta de una mano sea condición para otra.

Este cálculo ignora la identidad de la figura a la que se une la mano y el parentesco entre testigos. Los resultados son descriptivos. Las expectativas no son recuentos de predicciones independientes. El contraste relevante será repetir el cálculo condicionando también por el resto del grupo, sin usar el propio ejemplo cuando sea posible.

Ejecutar `node brechas/alternancias64.cjs cotejo --verificar` con las [entradas de B755](censoH11.md). En las tablas «anterior» indica un caso de control conocido, «mixto» la presencia de ambas formas y «puesto» el lugar dentro del grupo. Las etiquetas se conservan por separado de las lecturas gráficas.
