# B575 · Qué predice 522f al apartar los tres ejemplos de Cb13

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

[Programa](exacto522f.js) · [Resultados](exacto522f.json) · Ejecutar `node cotejo/exacto522f.js --verificar`

Fuera de la línea que motivó la pregunta quedan **nueve grupos escritos exactamente 522f** en las cuatro tablillas recitadas. En cinco de ellos el centro previsto contiene *ariki*. Al admitir una posición a cada lado son siete. Los siete aciertos incluyen las cuatro piezas. No hace falta la letra f para que se produzca la asociación.

| Tablilla y línea | Grupo en orden de recitado | Centro W | W con *ariki* más cercano | Distancia |
|---|---:|---:|---:|---:|
| Tahua Aa6 | 73 | 75 | 75 | 0 |
| Aruku Kurenga Bv8 | 11 | 15 | 17 | 2 |
| Aruku Kurenga Bv9 | 26 | 31 | 30 | 1 |
| Mamari Cb5 | 22 | 24 | 24 | 0 |
| Mamari Cb11 | 14 | 15 | 15 | 0 |
| Mamari Cb12 | 24 | 26 | 26 | 0 |
| Keiti Ev2 | 27 | 43 | 35 | 8 |
| Keiti Ev4 | 10 | 12 | 12 | 0 |
| Keiti Ev8 | 23 | 24 | 25 | 1 |

Ev4 tiene *ariki* también en W11. La tabla muestra el más próximo. Para maximizar emparejamientos en orden sin reutilizar un segmento, el programa toma el primero que cabe, que puede ser otro. En Bv8 se mantiene fuera del margen principal la coincidencia con W17 analizada en [B178](../baston/separarHanau.md).

| Forma sin Cb13 | Grupos | Centro | ±1 | ±2 |
|---|---:|---:|---:|---:|
| 522f exacto | 9 | 5 | 7 | 8 |
| 522 y 522y sin f | 5 | 2 | 4 | 5 |
| Otras simples con f más letras | 7 | 1 | 4 | 5 |
| 522y.070 | 1 | 0 | 0 | 0 |
| 522fy! con marca editorial, aparte | 1 | 1 | 1 | 1 |

El único 522 sin letra alguna es Cb1. No sumarlo otra vez a los cinco. La tabla permite comparar formas, sin decidir que tengan el mismo valor. La diferencia entre siete de nueve y cuatro de cinco es demasiado pequeña para atribuir *ariki* a las rayas.

El [cotejo con Barthel](ediciones522.md) distingue los siete rótulos concordantes de los nueve digitales. Corrección de nomenclatura en B580. Los tres renglones Ev pertenecen a Keiti (E). La Échancrée es D. La denominación inicial no intervino en ningún cálculo.

## Cómo se enlazan los datos

Se usa el [registro con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) publicado como [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), la [capa principal](../baston/notasRecitado.js) y el código oral 48. En las 83 líneas se comprueba el número de grupos y que la orientación elegida para los grupos corresponde a D1 mejor que la contraria. En Ev se invierte el orden de los grupos. En el JSON, T conserva el ordinal en el archivo con letras. G cuenta en dirección de la voz. La expresión «exacto» se refiere al rótulo de la transcripción. Es posible que la madera contenga detalles adicionales.

El centro se obtiene multiplicando (G − 0,5) por el cociente de segmentos y grupos, redondeando hacia abajo y sumando uno, antes de recuperar W original. Se conservan los grupos desconocidos en el denominador. Las dos matrices sin letras se consultan para ubicar las formas. D2 mueve los ordinales de Bv9, Aa6, Ev2 y Ev8. El código 522 por sí solo no permite recuperar la f en D2. La medida se refiere al [recitado registrado por Jaussen](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf), sin inferir una traducción de la tablilla.
