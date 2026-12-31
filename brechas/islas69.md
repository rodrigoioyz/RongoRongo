# B773 · La punta de Londres entre dos secuencias repetidas

31 de diciembre de 2026 · [Guía](guia69.md) · [Programa](islas69.cjs) · [Resumen](islas69.tsv) · [Localizadores](islas69detalle.tsv)

**009 puede tener otro signo enfrente aunque no se encuentre un hueco vacío.** En la transcripción T es lo que ocurre al final de Kv3. La identificación de la punta cambia de catálogo en catálogo.

## Una búsqueda que permite sustituciones

A diferencia de [B769](huecos69.md) y [B771](reservaRRC.md), no se oculta ningún número. Se buscan dos secuencias de tres componentes iguales en el mismo orden entre objetos distintos. Entre ambas secuencias se permiten de cero a cinco componentes de cualquier clase. Se requieren al menos cuatro números distintos entre las dos anclas juntas y una sola localización de la combinación en cada objeto utilizado. Se mantienen las siete líneas excluidas. Se recortan primero los prefijos y después los sufijos numéricos comunes del interior. Se fusionan resultados con idénticos bordes físicos en la misma pareja.

| Capa | Diferencias entre dos testigos | Solo 006 frente a vacío | Bloque con 006 frente a vacío | 006 frente a algo distinto sin 006 | 009 frente a vacío, solo o en bloque | 009 frente a algo distinto sin 009 |
|---|---:|---:|---:|---:|---:|---:|
| T | 70 | 0 | 0 | 8 | 0 | 1 |
| RRC numérica | 171 | 7 | 6 | 28 | 0 | 0 |

Las unidades son diferencias entre pares, no lugares únicos. Las posiciones de un signo repetido admiten recortes solapados. En particular hay dos alineaciones cercanas en Pv3 frente a Qv4 y la misma figura de Pr9 entra con H y con Q. Los dos catálogos tienen distinta cobertura. Las tablas describen la búsqueda, no la probabilidad de escribir un signo.

## El único contraste de 009 en T

[Gr6 y Kv3 en Barthel, 1958, p. 58](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=68) · [Referencia del paralelo G/K](https://www.kohaumotu.org/Rongorongo/Paralleltexts/parallel_GK.html) · [Fotografía completa del reverso de K](https://commons.wikimedia.org/wiki/File:Rongorongo_K-v_Small_London.jpg)

| T | Primer término | Separación repetida | Segundo término | Sigue en T |
|---|---|---|---|---|
| Gr6:21–26 | 005 → 066 | 380.001.003 | **290.001 → 066** | 380.001.003 |
| Kv3:11–16 | 005 → 066 | 380.001.003 | **290 → 001.009** | 380.001.003 |

El primer 066 está en los dos textos. En el segundo término G liga el 001 hacia la izquierda. K lo liga hacia la derecha y cambia el componente final. D1 y D2 conservan la misma oposición numérica, con distinta nomenclatura de caras. Son transcripciones relacionadas.

El primer 066 se cataloga como 65 en los dibujos [Gr6-022](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-022.png) y [Kv3-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-012.png). En la segunda posición G tiene [Gr6-024](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-024.png) y [Gr6-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-025.png) (290.1 → 65). En K aparece [Kv3-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-015.png) (1.69, confianza 4). El último dibujo [Kv3-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-016.png) solo se codifica 381, confianza 3. Por tanto, RRC discrepa **tanto en 009/069 como en la extensión del último grupo**. La fotografía histórica disponible no resuelve con seguridad la clasificación del remate. No se rellena el extremo a partir de G.

La conclusión acotada es que el lugar de la expresión está ocupado en ambas copias. La conservación absoluta de la identidad de 009 queda sin demostrar. Tampoco puede tomarse el ejemplo para traducir 066, 069 y 009 como una misma palabra.

## Otra advertencia

En Gr2 y Kr3 uno de los ocho contrastes de 006 en T enfrenta 004.006 con 004.064. También cambia un componente anterior. Conviene separar una mano de otro tipo de una ausencia material.

Ejecutar `node brechas/islas69.cjs cotejo --verificar` con los [datos de B763](marcos009.md). En el detalle, «pos» contiene los dos bordes del primer texto y los dos del segundo. «izq» y «der» son sus respectivos interiores tras el recorte. «anclas» conserva los números anteriores al recorte.
