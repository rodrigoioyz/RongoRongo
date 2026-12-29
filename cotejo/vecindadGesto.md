# B539 · ¿Se elige la mano según el signo que viene después?

29 de diciembre de 2026 · [Programa](vecindadGesto.js) · [58 posiciones por matriz](vecindadGesto.json) · [Pregunta sobre la pesca](tagata386.md)

**384 y 386 comparten al menos cinco continuaciones reconocibles en las dos matrices. Ante los peces solo aparece 386, pero, una vez retiradas las escenas que originaron la pregunta, queda muy poca evidencia.**

## Posición inmediatamente posterior

Leer la transcripción general por componentes. Contar el primer componente posterior sin saltar incógnitas ni cruzar el final de línea. El punto editorial no impone una frontera de palabra. Se conserva la información de unión en el JSON. Se utiliza el orden de las matrices generales, que en Ev difiere del recorrido oral.

| Componente siguiente | D1, veces tras 384 / tras 386 | D2 |
|---|---:|---:|
| 003 | 2 / 2 | 2 / 2 |
| 074 | 2 / 1 | 2 / 1 |
| 076 | 2 / 7 | 2 / 7 |
| 078 | 2 / 2 | 2 / 1 |
| 090 | 1 / 1 | 1 / 1 |

Además 008 es compartido en D1 y 071 en D2. Una cifra coincidente no garantiza que los pasajes sean copias. La pareja 076 importa por aparecer después de las dos formas en el propio Bastón, incluso en I14.

## Frecuencia de fondo por objeto

Para cada objeto se fijan las posiciones con sucesor legible, el número de 386 entre ellas y las que preceden al objetivo. Se reparten las etiquetas 384 y 386 sin reemplazo dentro de la pieza. La suma de las distribuciones hipergeométricas por convolución da la fracción de repartos con al menos tantos 386 como se observaron. Es una referencia condicionada por pieza, sin modelar las dependencias entre copias o estrofas. Los dos objetivos ya eran de interés. El cálculo es exploratorio.

| Objetivo inmediatamente después | D1 · 386 / casos y fracción de referencia | D2 |
|---|---|---|
| 700, 710 o 711 | 5/5 · 0,238 | 4/4 · 0,375 |
| Los mismos sin Aa7 y Er9 | 2/2 · 0,500 | 1/1 · 0,700 |
| 076 | 7/9 · 0,477 | 7/9 · 0,426 |

Fuera de las escenas iniciales solo queda el Bastón. La segunda aparición ante 700 en D1, Ia08 G11, está sin identificar en D2 Ia4 G11. El reparto 7 de 9 antes de 076 también se entiende por la abundancia de 386 en el Bastón. No se deduce de esos datos que la mano signifique pescar o engendrar.

## Dos decisiones editoriales más

En D2 Ia12 G53 e Ia14 G69 se descomponen sendos grupos como 380.064. En D1 los correspondientes Ia14 G54 e Ia12 G70 aparecen como 380.061, con variación adicional de orden en lo que sigue al segundo. Por eso no se incorporan como dos 384 omitidos. Se mantiene la distinción entre una figura entera del catálogo y una secuencia de cuerpo y mano cuya identificación cambia.

Ejecutar `node cotejo/vecindadGesto.js --verificar`.
