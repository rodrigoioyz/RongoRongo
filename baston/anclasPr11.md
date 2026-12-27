# Pr11 y Qv2 conservan dos figuras aunque cambia la segunda

**B84 · 27 de diciembre de 2026** · [Criterio](planVariantesDoble.md) · [Código](anclasPr11.js) · [Catálogo de controles](anclasPr11.json)

**La misma pareja de posiciones se conserva en dos tablillas.** [Albert Davletshin, 2017, pp. 76–78, tabla 2](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=19), ya identificó esta correspondencia. Su análisis clasifica las dos figuras de P y la primera de Q como tortugas y la segunda de Q como una variante que muestra el plastrón. La prueba nueva para este estudio es recuperar las dos posiciones por lo que viene después, sin elegir la coincidencia por la forma de las figuras, y evaluar qué significa para la pareja de I8.

## Cómo volver a localizar el pasaje sin 280 ni 290

Buscar 001.069, seguido a distancias de cinco y seis grupos por 067 y 014. Las **únicas** coincidencias entre todos los renglones de cada matriz son las filas siguientes. Las anclas se fijaron después de conocer el paralelo. Su rareza verifica la localización y no tiene valor de predicción independiente.

| Tablilla | Coordenada de 001.069 | Dos grupos anteriores | Cinco grupos hasta 067 a partir del siguiente en D1 |
|---|---|---|---|
| Gran San Petersburgo | Pr11 g11, Pa11 g11 en D2 | 280 – 280 | 002 – 067.000 – 067.000 – 300 – 067 |
| Pequeña San Petersburgo | Qv2 g3, Qb2 g3 en D2 | 280 – 290 | 021 – 067.067 – 067.450 – 336 – 067 |

En H, P y Q, las únicas apariciones simples de 664 en ambas matrices se encuentran en Pr11 y al final de Qv1. Corroboran el contexto anterior a escala del pasaje. En Q hay dos campos con ceros y un cambio de línea antes de la pareja. No se infiere que 664 sea vecino inmediato. Hr11 presenta lagunas y no permite decidir cuántas figuras habría en ese sitio. La continuación difiere en otras posiciones, por lo que no es un contraste de una sola variable.

### Calcos de Barthel, 1958

**Pr11.** En la parte derecha, antes del grupo con barra vertical y de los círculos apilados, las dos figuras presentan un remate inferior abierto hacia los costados.

![Pr11, dos tortugas con extremos extendidos](marcas/Pr11-par.png)

**Qv2.** Al principio del renglón se ve la primera figura con extremo extendido. En la segunda el cuerpo se cierra en una curva. Sigue el grupo de la barra y el motivo con rayas.

![Qv2, remate extendido y remate curvo](marcas/Qv2-par.png)

En [I8](marcas/I8-doble280.png) los dos remates están extendidos. Este parecido con P es visual. Los demás grupos de I8 son distintos. La observación no convierte I8 en una copia del texto de P.

### Por qué los números no bastan

- [Barthel, capítulo 4, p. 65](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=75), presenta la comparación con Hr11 y Qv1–2. No se deduce un blanco en la madera a partir de los espacios del cuadro. El [índice de Barthel, entradas 280 y 281](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=44) remite a Qv2 bajo ambos números.
- La [comparación digital de P y Q](https://garshin.ru/linguistics/scripts/rongo/corpus/p-q-comparison.htm) y el [renglón Qv2](https://rongorongo.top/line/Q/b/2) conservan la forma 290b para la segunda figura de Q. Las matrices omiten la letra. El 290 numérico de esa casilla no demuestra que haya una segunda palabra.
- Davletshin numera las dos posiciones de P como Pr11:13 y Pr11:14, y las de Q como Qv2:1 y Qv2:2. Usa su propia unidad. En la tabla de este proyecto son g9–10 y g1–2. Su clasificación del segundo signo de Q como variante de la misma familia es una hipótesis publicada sobre la forma. No se generaliza a todos los 290 ni se identifica 290 con 280 en bloque.

### Control sin los dos renglones de partida

Tres marcos de vecinos completos admiten tanto 280 como 290 en ambas matrices. Son **440 / 002** en Hr7, Qr6 y Pr6, **600 / 600** en Hv2 y Pv4, y **306.711 / 755** dos veces en Ab1. Los dos primeros pertenecen a pasajes de H, P y Q ya tratados en la tabla 2 de Davletshin. Las dos comparaciones de Pr6 con Hr7 y Qr6 proceden de un solo lugar. Solo D1 añade 380.001 / 001 en Ev4 y Ca14. En Hv9 se conserva la secuencia inversa 290 – 280, que el autor señala como problema al cotejarla con Pv10.

Para 048 y 049 no se encuentra un solo par de vecinos idénticos que enmarque ambas alternativas en estas condiciones. La vecindad 048 – 049 en R no establece su equivalencia. Los dos análisis son descriptivos y no permiten inferir ausencia de equivalencias en otros entornos.

**Alcance.** Mantener dos figuras en un pasaje transmitido dos veces da más apoyo a la intención de escribir la pareja que una repetición aislada. No permite excluir una repetición heredada del modelo, ni distinguir numeral, dos palabras, una sola palabra reduplicada o una convención del dibujo.

### Fuentes gráficas y reproducción

[Pr original](https://upload.wikimedia.org/wikipedia/commons/e/ed/Barthel_Pr.png) · [Qv original](https://upload.wikimedia.org/wikipedia/commons/9/9d/Barthel_Qv.png) · [Recortes](recortarPQ.ps1). T. S. Barthel, 1958, reproducción en Wikimedia Commons. Se recortaron vistas de 1000 píxeles de ancho y se ampliaron seis veces, sin reconstruir líneas. El programa escala las cajas si se utilizan los originales. La foto general de P consultada no permitió confirmar esos detalles de la incisión. Son dibujos de una misma edición.

Para verificar los conteos ejecutar `node baston/anclasPr11.js --verificar`. Los dos lugares se conocían por [B81](copias.md) y la comparación posterior con las fuentes. La consulta del calco es manual.