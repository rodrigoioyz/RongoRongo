# B801 · El vecino de la figura humana y el del ave en R

31 de diciembre de 2026 · [Registro](guia69.md) · [Programa](comparar74.cjs) · [Recuento](comparar74.tsv) · [Comparaciones](pares74.tsv) · [Contextos](flancos74.tsv) · [Correspondencia con RRC](figuras206.tsv)

**La misma pieza R presenta dos continuaciones que se repiten en otras piezas.** Con el ave de Rb7 se repite el 004 de A. Con la figura humana de Ra4 se repite el 050 de B. La segunda correspondencia tiene una excepción en N. El contraste dentro de R mantiene la pieza y la terminación 74f, pero cambia el cuerpo, la línea y el contexto. La cifra 206 de Barthel no equivale automáticamente a 230 de RRC.

## Barrido de las demás terminaciones

A partir del hallazgo exploratorio de [B800](ave74.md), se tomaron todos los grupos terminados en 074 que tienen un sucesor completo. Se comparó cada par con la misma secuencia de números en el centro y distintas familias de objetos, uniendo H/P/Q y G/K como en [B794](retirar64.md). Se conservaron los límites de grupo. Se ignoraron los sufijos, disponibles para el centro y el sucesor en la tabla de contextos. La identidad del vecino requiere igualdad de **todos** sus componentes en orden.

En T, diez tipos permiten 246 comparaciones. Si el centro debe incluir al menos dos componentes quedan nueve tipos y 116 pares. Los únicos tres pares con el mismo sucesor son los siguientes.

| Centro numérico | Lugares | Vecinos a la izquierda | Sucesor compartido |
|---|---|---|---|
| 001.074 | Ab2#81 y Qr8#31 | 325.074 y 624 | 001.074, repetición del centro |
| 606.074 | Ab7#11 y Rb7#26 | 009 y 082 | **004** |
| 206.074 | Bv3#4 y Ra4#18 | 116 y 002 | **050** |

De los 105 pares de compuestos con ambos vecinos izquierdos disponibles, solo coincide el que toma la segunda posición de la repetición de 001.074 en A y Q. Así, las dos coincidencias con 004 y 050 conservan un grupo a la derecha y difieren por la izquierda. En D1 y D2 se conservan las tres coincidencias derechas. El total de pares de compuestos sube a 176 en D2.

Los pares comparten observaciones y están muy desequilibrados. Por ejemplo, 93 de los 116 pares son de 006.074. La fracción 3/116 no mide la probabilidad de un hallazgo fortuito. Las búsquedas nacen del examen del corpus, sin muestra nueva de validación.

## Tres figuras que Barthel reúne bajo 206.74f

El [índice del impreso de 1958, p. 108](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=118) enumera Bv3, Nb2 y Ra4. Sus líneas de texto confirman 50 en B y R, y 204.74f en N.

- En B, [Bb3-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-004.png) precede a [Bb3-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-005.png). En R, [Rv5-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv5-018.png) precede a [Rv5-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv5-019.png). Los dos dibujos del centro tienen terminaciones abiertas por arriba y una forma arqueada a la derecha. El catálogo RRC anota **200.74 en B y 226.74 en R**. El 50 siguiente coincide incluso donde cambia la clasificación de la figura.
- En N, [Nv2-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/N/Nv2-005.png) y [Nv2-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/N/Nv2-006.png) están seguidos. En el primero se abren varios trazos en abanico y en el segundo sobresalen dos puntas largas. La extremidad sube en ambos. Barthel distingue **206.74f y 204.74f**. RRC registra 200.74 en ambos y da confianza 4 a cada uno. El [grupo posterior](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/N/Nv2-007.png) tiene confianza 1 y no hace falta interpretarlo para reconocer que el vecino inmediato de la primera figura es otra figura.
- En T los tres 204.074 con sufijos continúan con 381 en Hr1, 470 en Hv11 y 079 en Nb2. No hay una terminación única para esa segunda forma.

De los 107 grupos de T que acaban en 074 y tienen sucesor válido, solo B y R continúan con 050 aislado. Entre los que **empiezan** por 206 pero acaban de otro modo, ninguno continúa con 050 aislado. La excepción de N impide tratar esa asociación como obligatoria. Si se exigiera que las ediciones coincidieran en la identidad numérica del cuerpo humano de B y R, la comparación tampoco se sostendría.

La evidencia distingue una elección de forma y una preferencia local de continuación. No identifica qué palabra representa el cuerpo, si el 074 se pronuncia o si 004 y 050 cumplen la misma función. En particular sería circular inferir dos verbos diferentes de los vecinos y luego usar esos mismos vecinos para demostrar que el brazo verbaliza.

Verificar con `node brechas/comparar74.cjs cotejo --verificar`. Los registros de 206, 204, 306, 606 y 607 con otros finales se incluyen como controles en la tabla de contextos.
