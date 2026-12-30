# B558 · Dónde se puede comprobar la voz de las dos manos

29 de diciembre de 2026 · [Plan](planCuerpos.md) · [Cálculo](coberturaCuerpos.js) · [Todos los puntos](coberturaCuerpos.json)

**En las 83 líneas con recitado, solo 204/206 y 304/306 permiten comparar las dos formas de una mano elevada en el mismo cuerpo numérico y renglón.** Las dos matrices sitúan esos contrastes en Er5, Er6 y Bv9. Si se consideran dos manos elevadas, 254/256 agrega tres renglones de Tahua. Los estudios [B534–B537](gesto.md) ya examinaron esos pasajes. Esta delimitación amplía el inventario gráfico sin volver a puntuar su vocabulario.

Cada celda de números da la frecuencia de la forma bifurcada y de la dirigida hacia fuera, en ese orden. Los totales cuentan componentes positivos del catálogo dentro de la matriz general. Las columnas de voz se basan directamente en las líneas emparejadas con la recitación. No son frecuencias de palabras. Una cifra no garantiza la conservación de letras, orientaciones o detalles de talla. Los nombres de línea de la última columna son comunes a las dos ediciones.

| Par | Manos | Total D1 | Total D2 | En líneas con voz D1 | En líneas con voz D2 | Ambas en la línea recitada |
|---|---|---:|---:|---:|---:|---|
| 204/206 | una | 29/41 | 33/41 | 8/13 | 8/12 | Er5, Er6 |
| 224/226 | una | 9/11 | 9/12 | 1/4 | 1/4 | — |
| 244/246 | una | 32/18 | 31/20 | 9/4 | 9/4 | — |
| 274/276 | una | 1/8 | 1/8 | 0/1 | 0/1 | — |
| 284/286 | una | 1/4 | 0/4 | 0/3 | 0/3 | — |
| 294/296 | una | 4/2 | 4/2 | 1/2 | 1/2 | — |
| 304/306 | una | 8/63 | 8/70 | 2/25 | 2/25 | Bv9 |
| 324/326 | una | 9/29 | 10/29 | 5/15 | 5/16 | — |
| 344/346 | una | 6/7 | 4/9 | 0/0 | 0/0 | — |
| 374/376 | una | 1/15 | 1/15 | 1/3 | 1/2 | — |
| 384/386 | una | 23/35 | 23/35 | 10/10 | 10/10 | — |
| 404/406 | una | 3/8 | 3/8 | 0/0 | 0/0 | — |
| 524/526 | una | 2/3 | 2/3 | 1/1 | 1/1 | — |
| 574/576 | una | 1/1 | 1/1 | 1/0 | 1/0 | — |
| 214/216 | dos | 14/7 | 13/8 | 2/2 | 2/2 | — |
| 254/256 | dos | 52/21 | 56/21 | 23/8 | 23/8 | Aa4, Aa7, Ab3 |
| 314/316 | dos | 1/12 | 1/11 | 0/3 | 0/3 | — |
| 354/356 | dos | 2/9 | 2/8 | 1/0 | 1/0 | — |
| 504/506 | ambigua | 3/3 | 4/3 | 0/1 | 0/1 | — |

La última pareja queda fuera de las inferencias. 506a tiene una mano elevada, 506b dos y las cifras solas no hacen la distinción. En la serie 400, **ninguno de los once componentes 404 o 406** está en una línea con recitación. Es un límite de cobertura.

En la serie 500 hay una oportunidad de comparar tablillas distintas. El único 524 con voz se encuentra en Aa6 y el único 526 en Er4. El contraste 574/576, en cambio, solo tiene voz en Bv4. La comparación con la tablilla S sirve para examinar la escritura. No se dispone de una recitación de S que indique qué se pronunció ante el otro dibujo.

El JSON identifica grupo G y componente K desde uno. Se admiten solo identificaciones numéricas positivas exactas. Para la voz se conserva la numeración del proyecto en [notasRecitado.js](../baston/notasRecitado.js). Ejecutar `node cotejo/coberturaCuerpos.js --verificar`.
