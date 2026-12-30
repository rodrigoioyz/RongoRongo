# B527 · Tres pares de manos que habían quedado fuera del control de B521

29 de diciembre de 2026 · [Plan B525](planGesto.md) · [Programa](reservaGesto.js) · [Todos los pares](reservaGesto.json)

Pozdniakov incluye en su [figura 4a](https://doi.org/10.3406/jso.1996.1995) tres comparaciones del mismo cuerpo que [B521](alternar386.md) no había considerado. Aquí se admiten sin exigir la tercera forma hacia dentro. Se mide también cuántas veces los dos lugares **conservan** la misma mano. La correspondencia cruzada de 304 con 206 cambia el cuerpo y queda fuera.

## Resultado entre piezas

Se consideran dos componentes homólogos en grupos iguales o distintos. A izquierda y derecha deben coincidir uno o dos componentes legibles. En las celdas se dan **conservaciones / cambios**. Se cuentan pares de posiciones, aunque algunos pertenezcan a un mismo pasaje copiado.

| Familia | Un vecino por lado D1 | D2 | Dos vecinos por lado D1 | D2 |
|---|---:|---:|---:|---:|
| 244/246 | 4/3 | 4/3 | 1/0 | 2/0 |
| 254/256 | 7/8 | 8/10 | 5/3 | 5/5 |
| 604/606 | 5/4 | 6/4 | 1/0 | 2/0 |

Los tres pares cambian con un vecino por lado. Solo 254/256 resiste el segundo corte. Dentro de la misma pieza aparecen además cuatro conservaciones de 604/606 en cada matriz con un vecino, tres dentro de la misma línea y una entre líneas. Ningún cambio interno supera siquiera el primer corte en estas tres familias. No se mezclan los intervalos superpuestos en una misma línea.

## Dos pasajes que sobreviven en ambas matrices

- En el inicio, tras 200.048 y antes de 755.003, H y Q tienen 254 y P tiene 256. Comparar las tres versiones produce dos pares con cambio y uno sin él.
- En Hv7 y Pv9, entre 001 – 290 y dos 450 seguidos de 600, vuelven a alternar H con 254 y P con 256.

Los otros dos cambios que solo da D2 ponen a H en el papel inverso, con 256. Es importante revisar las marcas de duda antes de usarlos contra la tendencia de H. No hay ocho sustituciones independientes. Una edición que omite o completa un signo decide aquí si se conserva el ejemplo.

La figura 4a de 1996 usa una noción de paralelo más amplia. Que 244 y 604 no den cambios con los dos flancos estrictos de esta prueba no refuta las comparaciones publicadas.

Repetir con `node cotejo/reservaGesto.js --verificar`.
