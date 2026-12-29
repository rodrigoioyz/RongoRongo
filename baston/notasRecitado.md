# Una nota francesa contada como recitado y cinco intervenciones editoriales

**B332–B333 · 28 de diciembre de 2026** · [Programa y capa reutilizable](notasRecitado.js) · [Seis direcciones y resultados](notasRecitado.json) · [Matriz original intacta](../experimentos/Viento_lluvia.js)

## B332 · El caso de poporo

La búsqueda de otra lectura de 13 llevó a revisar los límites de *poporo*, código oral 288. En [Barthel, p. 178, XIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10), Bv4 tiene 55 segmentos separados por rayas. Los cinco con la palabra están en W35, 37, 40, 42 y 44. Tras W55, que termina en *kua hakaroa*, sigue una nota en francés sobre dos plantas. Después empieza XV. En la matriz, la nota queda en Bv4 W56, con 40 códigos. El 26.º es 288. Los códigos 293–326 solo aparecen aquí. La etiqueta impresa, la separación antes de XV y el cambio de idioma justifican retirar el segmento en una capa de análisis oral.

## B333 · Conservar la diferencia entre una nota y una lectura alternativa

Se inspeccionaron también las indicaciones alemanas de tachado y sobreescritura en [pp. 173–199](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=5). En cinco lugares entran en la matriz, a veces junto con material rapanui. Las siguientes decisiones producen una lectura de sensibilidad del texto principal. No equivalen a restaurar una grabación. No se presupone que un tachado sea irrelevante para la historia de la lectura.

| Dirección original | Página | Decisión en la capa principal |
|---|---|---|
| Br4 W29, códigos 8–10 | [174](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=6) | Retirar la indicación y *kua kake* tachado antes del salto de página. Conservar el resto, incluido el siguiente comienzo de frase. |
| Br4 W34, 4–10 | [175](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=7) | Conservar *e kua tuu* y separar la anotación interlineal que propone *kua tua* con explicación francesa. |
| Bv4 W56 entero | [178](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10) | Excluir la nota tras el final del canto XIV. |
| Bv8 W42 entero | [180](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=12) | Excluir el segmento tachado entre la referencia al sol y la siguiente expresión con *vai*. |
| Bv12 W22, 4–5 | [181](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13) | Excluir la indicación de tachado y *ua*. El resto se conserva. |
| Cb4 W14 entero | [191](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) | Excluir el segmento tachado. Conservar los *manu rere* posteriores. |

| Tratamiento | Líneas | Segmentos | Ocurrencias de códigos | Códigos distintos | Segmentos con poporo | Líneas con ua |
|---|---:|---:|---:|---:|---:|---:|
| Matriz original | 83 | 4 224 | 14 782 | 736 | 22 | 27 |
| Retirar solo Bv4 W56 | 83 | 4 223 | 14 742 | 702 | 21 | 27 |
| Seis intervenciones | 83 | 4 221 | 14 717 | 696 | 21 | 26 |

La diferencia de 40 tipos incluye códigos editoriales y formas atestiguadas solo en los fragmentos separados. Ninguna cifra equivale al tamaño del léxico rapanui. No se hizo una edición crítica completa. En particular estas capas mantienen la división de los demás segmentos y los códigos de origen.

**Dónde importa.** Para los métodos que proyectan cada posición gráfica en el segmento oral proporcional, se comparó la dirección W original antes y después, deshaciendo la renumeración. Con las seis intervenciones el centro proyectado apunta a un segmento distinto en 22, 14 y 9 posiciones de Bv4, Bv8 y Cb4 en D1 y en 28, 13 y 1 en D2. Que cambie el centro no significa que cambie el acierto de una ventana. No se rehicieron los experimentos antiguos ni se sustituyeron sus resultados. Los análisis de *ua* en Bv12 y de los tres renglones con desplazamientos deben especificar la capa. Ninguna de las cinco líneas con 13 se toca. Las 358 menciones por segmento de *henua* permanecen.

**Reproducción.** Desde la raíz, `node baston/notasRecitado.js --verificar` compara los cálculos con el JSON guardado. Con `--exportar` se emiten ambas ediciones en la capa principal con campos W original y lectura consecutiva. Desde otro programa, `capa(o, modo)` admite `original`, `sinNota` y `principal`. Se comprueban las secuencias completas antes de intervenir y no se modifica el origen.
