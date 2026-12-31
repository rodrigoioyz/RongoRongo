# B891 · ¿Se sustituyen 004, 010 y 022 con sus dos vecinos de cada lado?

31 de diciembre de 2026 · [Programa](recambioPunta.cjs) · [Resumen](recambioPunta.tsv) · [Inventario](pasajesPunta.tsv) · [Casos largos](largosPunta.tsv)

Se recorre el conjunto de las líneas de cada edición, también las que no tienen voz. Se enmascara un componente 004 y se busca en otra posición un componente diferente entre los mismos números. El radio r es el máximo número de componentes consecutivos iguales **a cada lado**. El radio rc exige además la misma distribución entre grupos dentro de la ventana. No se cruza una barrera, una figura de número inválido ni un cambio de línea. No se solapan los dos pasajes en una misma línea. Se neutralizan los sufijos. La tabla de detalle retiene los nueve rivales especificados en el programa y todo rival con radio dos o mayor.

| Contraste en RRC | Pares con un vecino por lado | Marcos numéricos distintos | Conservan las uniones | Dos vecinos por lado |
|---|---:|---:|---:|---:|
| 004 frente a 010 | 280 | 37 | 41 | 0 |
| 004 frente a 022 | 100 | 27 | 62 | 0 |
| 004 frente a 045 | 45 | 10 | 37 | 1 |
| 004 frente a 053 | 30 | 12 | 26 | 0 |

Son combinaciones de posiciones, no 280 o 100 testimonios independientes. Hay 448 centros 004 con al menos un vecino válido por lado. En T y D1 hay 52 pares con 010 y 22 con 022. En D2 hay 56 y 21. **En ninguna de las cuatro ediciones se llega a dos vecinos por lado con 010 o 022.** Un nombre usado para varios perfiles por Metoro no garantiza que esos perfiles puedan sustituirse libremente en la escritura.

## Un contraste entre Tahua y Aruku Kurenga

| Lugar | Marco RRC con cuatro vecinos fijos | Centro | Voz local |
|---|---|---|---|
| Bv9 G39–41 | 200.010 – 004.006 – 022f | [![Bb9-040](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb9-040.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb9-040.png) | W47–49 *ki te tuuga o to toga / e tagata rere / mai ki te totoga e* |
| Aa2 G73–75 | 200.010 – 045.006 – 022f.256.063 | [![Ar2-074](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar2-074.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar2-074.png) | W76–78 *ma to ipu / kua tuu te rima / i te tapamea* |

El quinto componente de la ventana es 022 en ambos. Los añadidos de G75 quedan fuera. En T, la alineación local de Bv9 incluye 305 – 004.064 – 022f mientras Aa2 tiene 302 – 045.006 – 022bf.243. La coincidencia exacta depende del análisis de componentes en RRC. Los dibujos muestran a la derecha dos terminaciones diferentes. La de Aa2 tiene dedos abiertos. En Bv9 se ve una bifurcación. No se puede asignar todo el cambio al primer componente.

En los textos sin recitado, T y las dos D permiten contrastar en P y Q el cambio de 004.052 a 001.052 en una secuencia repetida con 045. En RRC, Rr7 G21 y Pv11 G7 admiten 004 y 056 con dos vecinos de cada lado, pero el segundo pasaje es incierto en T. Los casos de H, P y Q con 004.006 y 001.006 dependen de una misma posición de referencia en Hv6. La tabla de casos largos preserva las identificaciones editoriales, incluso los resultados que no se apoyan en otras ediciones.

## Comparación adicional motivada por el resultado

En los compuestos recitados de dos componentes se observó una diferencia entre 004.006 y 004a.006. Se comprobará con *rima* y *toga*, con las divergencias de T y con una serie de control. Además de [B786](formasMano.md), que ya distinguía formas de dedos en otras figuras, se conoce [R100](../mamari/doble004.md). La prueba nueva es si la terminación de 006 anticipa *rima* cuando se cambia de base. Para el control se emplean todos los otros grupos RRC de dos componentes acabados en la familia 006, salvo las bases 004 y 045 ya vistas. Se clasificará la terminación en calcos numerados sin palabras, en orden del hash de B893/ y la referencia, antes de calcular los resultados.
