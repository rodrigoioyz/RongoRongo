# B564 · Fuera de la inversión, 069 no predice *kua puo*

29 de diciembre de 2026 · [Inversión](inversion069.md) · [Todos los grupos](control069.json) · [Programa](control069.js)

Hay un antecedente de la alineación. Las tablas de consulta de Helulf ya sitúan *kua iri kua puo* en [Ca9-25](https://helulf.se/Rongorongo/Dream%20Voyager/Mamari/Upgraded%20C%20text/Ca9.htm) y *tagata kua puo tona mea* en [Cb9-21](https://helulf.se/Rongorongo/Dream%20Voyager/Mamari/Upgraded%20C%20text/Cb9.htm). Su numeración difiere de la de las matrices. El recitado es el mismo. El aporte de B563 es comprobar la selección por anclas y buscar las otras inversiones de esa estructura, sin atribuir prioridad sobre la colocación de las palabras.

## Dos maneras de ponerla a prueba

**Desde la figura.** Se retiraron Ca9 y Cb9. Para cada grupo que contiene 069 se estimó el segmento oral por su centro proporcional dentro del renglón. Con G desde 1, n grupos y m segmentos, el centro es 1 + piso((G − 0,5) × m/n). Se contó la distancia mínima a cada forma, sin salir de la línea.

| Después de retirar los dos renglones | D1 | D2 |
|---|---:|---:|
| Grupos con 069 | 18 | 17 |
| Grupos con 069 solo | 5 | 4 |
| Con *kua puo* hasta dos segmentos del centro | 0 | 0 |
| Con *puo* hasta dos segmentos del centro | 0 | 0 |
| Con *poo* y *pouo* en el centro | 1 | 1 |

El último caso es [Cb8 G27](../mamari/lecturaCb.md#cb8). Entre dos 700, W26 y W30 contienen *kahi*. En W27 se oye, según la transcripción, *te ahine poo pouo*. La forma es **poo** (645). No se convirtió en *puo* (196). Fuera de Mamari quedan catorce y trece grupos respectivamente, sin ninguna de las tres palabras a dos segmentos. Este método es una prueba de predicción aproximada. No descarta errores de alineación.

**Desde la expresión.** Solo cuatro segmentos contienen la pareja contigua [16,196], *kua puo*. Aparte de los dos de la inversión, Br7 W37 se proyecta sobre 570.084 y Cb14 W5 sobre 530.070 en las dos matrices. Ninguna de esas dos líneas tiene 069 explícito. En Cb9 D1 el centro de W24 cae un grupo después de 069 debido a la unión con 010.002. Se mantiene la colocación de B563 por el orden de las anclas.

## Qué queda

Es defendible que Metoro siguiera el desplazamiento de dos dibujos en Mamari. **La asignación universal 069 = *puo* no se sostiene.** La hipótesis siguiente es que la expresión pueda aparecer con figuras de cabeza diferenciada aunque no esté escrito 069 como pieza separada.

[Barthel, 1958, pp. 290–291](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=32) ya señalaba las respuestas contradictorias de Metoro. Propuso comparar 069 con el tocado del *timo* y con 569 y 580. Se trata de su interpretación. El contraste aquí no identifica un oficio, una forma de sombrero ni una lectura fonética.

Ejecutar `node cotejo/control069.js --verificar`. Los índices del JSON distinguen 16, 196, 645 y 287. La distancia nula por ausencia se guarda como `null` y una coincidencia exacta como 0.
