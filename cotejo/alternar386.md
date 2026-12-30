# B521 · La alternancia de manos se repite en otros tres pasajes

29 de diciembre de 2026 · [Predicción y controles B520](planManos386.md) · [Programa](alternar386.js) · [Pares completos y denominadores](alternar386.json)

**Al excluir 384 y 386, las dos matrices conservan cuatro pares de posiciones en tres lugares de H con 204/206, 304/306 y 324/326.** Ninguno de los contrastes con la mano hacia el cuerpo conserva dos componentes por lado. Todas las coincidencias estrictas pertenecen a las versiones paralelas H, P y Q. Es una regularidad localizada en esa tradición de copias.

## Cómo se contó

Se cruzan las tres listas de [Barthel, p. 270](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12). Las ocho bases de prueba son 200, 300, 320, 340, 370, 400, 520 y 730. La base 380, excluida de los totales, está al final de cada tabla del JSON con `original` verdadero. Un final 1 corresponde aquí a mano hacia dentro, 4 a mano bifurcada y 6 a mano dirigida hacia fuera. Esta convención se aplica solo a los triples cotejados.

La unidad es una pareja de posiciones en objetos distintos dentro de una base. La oportunidad exige que en las dos posiciones sean legibles los vecinos que se van a contrastar. Se comparan los componentes sin cambiar su orden, aunque se unan de otro modo en grupos. G y K identifican grupo y componente dentro del grupo. Se admite que las manos cambien, sin permitir otro cambio en los flancos solicitados.

| Finales | Un vecino por lado D1 | D2 | Dos vecinos por lado D1 | D2 |
|---|---:|---:|---:|---:|
| Bifurcada y hacia fuera, 4/6 | 15/1554 | 21/1662 | 4/1372 | 4/1541 |
| Hacia dentro y bifurcada, 1/4 | 0/341 | 1/342 | 0/293 | 0/318 |
| Hacia dentro y hacia fuera, 1/6 | 0/1914 | 0/2118 | 0/1584 | 0/1742 |

## Qué lugares producen los cuatro pares

| Posiciones de D1 | Dos componentes previos | Alternancia | Dos posteriores |
|---|---|---|---|
| Hv5 G3 y Pv6 G55 | 200, 736 | 204 / 206 | 385, 600 |
| Hr4 G54 y Qr4 G32 | 260, 008 | 304 / 306 | 003, 069 |
| Hr6 G49 y Qr6 G18 | 027, 003 | 324 / 326 | 076, 700 |
| Hr6 G49 y Pr6 G16 | 027, 003 | 324 / 326 | 076, 700 |

Al eliminar los cruces internos de H, P y Q, el contraste 4/6 da 0/1181 y 0/1316 en el corte estricto. Los demás contrastes también quedan en cero. Con un vecino sobreviven 9 y 15 parejas 4/6, todas concentradas en 734/736. Los pares de posiciones no constituyen ensayos independientes. Las dos ediciones remiten a los mismos objetos.

## Límite editorial

En [el impreso de Hv5 y Pv6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=77) la cifra inmediatamente anterior también varía, 734 frente a 736. En [Hr4 y Qr4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=71) se conserva el contraste 304 frente a 306s. En [Hr6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=72) se imprime **326** para H, donde las matrices dan 324. Las filas abreviadas de P y Q de ese cuadro tampoco establecen un contraste separado en esa posición. Las tres filas de H merecen distinta confianza.

El comportamiento vuelve plausible la conjetura de Barthel para el paralelo original. Sin un examen físico no se puede distinguir con seguridad un cambio de mano durante la escritura de una diferencia al catalogar trazos. El resultado es una pauta de sustituciones entre formas. No asigna sonido ni vocabulario.

Repetir con `node cotejo/alternar386.js --verificar`.
