# B1010 · El brazo acodado fuera de las cuatro tablillas de Metoro

1 de enero de 2027 · [Fuentes y citas](fuentes83.md) · [Programa](externos063.cjs) · [22 soportes](soportes063.tsv) · [52 grupos y sus vecinos](externos063.tsv)

**El compuesto se puede localizar con seguridad en tres versiones del mismo pasaje. La división en grupos cambia según el catálogo.** No contamos con un recitado equivalente para traducirlo.

## Extensión de la búsqueda

Se excluyeron Tahua (A), Aruku Kurenga (B), Mamari (C) y Keiti (E) antes del recuento. De los 11.862 registros de RRC quedaron 8.117 en 22 soportes, incluidos fragmentos. Se buscó el componente literal `63` entre puntos, escrito aquí también como 063. Cada registro se cuenta una sola vez.

| Condición | Grupos |
|---|---:|
| Con 063 en 11 soportes distintos | 52 |
| Con 063 y confianza de catálogo 4 o 5 | 28 |
| Solo 063 | 7 |
| Con 063 y 256 en el mismo grupo | 7 |
| 022f.256.063 o 022f seguido de 256.063 | 5 |

Las filas se solapan. Los siete casos aislados proceden de I, M, O y S. Dos tienen confianza 1 y cinco carecen de valor en ese campo. Esa limitación afecta precisamente a la comparación con los [27 grupos aislados de B y E](alternar063.md). No es posible convertir una confianza ausente en evidencia positiva o negativa.

## Un pasaje conservado en H, P y Q

Se inspeccionaron los siguientes recortes de RRC. La numeración de la segunda transcripción, T, cuenta desde uno los campos separados por guiones en cada línea.

| Soporte y calcos | Grupos RRC | Campo T | Forma T |
|---|---|---|---|
| Santiago, [Hr7-038](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr7-038.png) | 22f.256.63 | Hr7 #36 | 22bf.343 |
| San Petersburgo, [Pr7-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-006.png) y [Pr7-007](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-007.png) | 22f / 256.63 | Pr7 #6 | 22bfy.343 |
| San Petersburgo, [Qr7-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr7-025.png) | 22f.256.63 | Qr7 #21 | 22bfy?.243 |
| Otro contexto, [Sv3-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sv3-018.png) | 22f.256.63 | Sa2 #15 | 22f.243 |
| Otro contexto, [Hr8-008](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr8-008.png) | 22f.256.63 | Sin cotejo | — |

En las tres primeras filas, RRC conserva literalmente los cinco grupos anteriores y los ocho siguientes al conjunto, tomando los dos registros de P como centro. Los tamaños se eligieron al inspeccionar el paralelo. A la izquierda P llega al inicio de línea y el noveno grupo de la derecha difiere.

- Antes se lee en el catálogo `200.6.3 28 27.95 200.10 45.52`.
- Después se encuentra `5 99 1.h 7 4 600 522 600.381`.

En los calcos de H y P la cabeza tiene una hendidura. En Q y S se dibujan dos extremos ensanchados unidos por el centro. Los cuatro muestran un extremo acodado a la derecha. T distingue 343 de 243 en esas dos parejas y agrupa el elemento izquierdo con la figura incluso en P. La correspondencia de campos se ha seleccionado a mano por los signos vecinos. El programa comprueba sus formas y muestra los entornos para que se pueda revisar la selección.

**Consecuencia.** H, P y Q proporcionan tres testimonios físicos de un pasaje compartido. Contarlos como tres predicciones independientes inflaría la evidencia. En P la barra ocupa un recorte propio en RRC y un campo compartido en T. Hace falta una fotografía de los surcos para establecer el contacto físico. Ninguno de esos cortes fija por sí solo un límite de palabra.

La comparación con [Tahua](vecindad256.md) admite más de una asociación oral. El siguiente contraste útil es examinar si las terminaciones y los vecinos de 243 y 343 cambian de forma regular en otros pasajes, reservando S para una comparación aparte. El recuento no asigna *toki* a 063 ni *tapamea* a 022f.

## Reproducción

Usar las [entradas documentadas de cotejo](../cotejo/README.md), entre ellas [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), y añadir a ese directorio [corpus_transliterations.json de RRC](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/corpus_transliterations.json). Las rutinas del proyecto comprueban los identificadores de los archivos. Desde la raíz ejecutar

```sh
node brechas/externos063.cjs cotejo --verificar
```

En la tabla de grupos, un guion indica un vecino no disponible en la misma línea o una correspondencia T sin revisar. La confianza corresponde al grupo que contiene 063. Las dos transcripciones son representaciones de las mismas inscripciones.
