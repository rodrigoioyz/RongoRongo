# Metoro sigue las figuras de Keiti en el orden contrario en una cara

**B227–B228 · 28 de diciembre de 2026** · [Método fijado en B226](planSentido.md) · [Código](sentidoKeiti.js) · [Resultados de las 83 líneas](sentidoKeiti.json)

## B227 · Orientar el recitado sin 090, 090f, 092 o 095

[Barthel, 1958, p. 202](https://kohaumotu.org/rongorongo_org/metoro/barthel.html) ya informó de la inversión. Para comprobarla sin imponer la orientación de la matriz oral se usó directamente el [catálogo de Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Solo se extraen las palabras de la matriz de R045. El programa verifica que las dos versiones repiten la misma voz. Se cuentan una sola vez.

En cada línea se emparejan signos simples y segmentos de voz en orden con las veinte referencias de [B224](planInteriores.md). No se admiten cruces ni reutilizar un segmento. Se pueden saltar signos o segmentos en ambos sentidos por igual. El cálculo conserva el mayor número posible de emparejamientos. No intervienen las palabras de la lista de insectos, *hakaua* ni *ihe*. El máximo admite coincidencias por azar. La comparación es entre dos sentidos en igualdad de condiciones, sin exigir una lectura íntegra.

| Cara | Líneas a favor del catálogo | A favor del inverso | Empates | Coincidencias en orden / inverso | Margen al quitar una referencia por vez |
|---|---:|---:|---:|---:|---:|
| B recto | 6 | 0 | 4 | 72 / 53 | +15 a +19 |
| B verso | 10 | 0 | 2 | 73 / 48 | +20 a +25 |
| A b | 7 | 1 | 0 | 109 / 76 | +24 a +33 |
| A a | 8 | 0 | 0 | 116 / 76 | +28 a +41 |
| C b | 9 | 0 | 5 | 54 / 33 | +16 a +21 |
| C a | 8 | 0 | 6 | 72 / 53 | +15 a +19 |
| E recto | 8 | 0 | 1 | 81 / 51 | +25 a +31 |
| **E verso** | **0** | **7** | **1** | **38 / 62** | **−24 a −17** |
| E verso sin Ev7 | 0 | 6 | 1 | 33 / 52 | −19 a −12 |

La última fila es un control, no se suma. Empatan Er2 y Ev2 en Keiti. La única línea de las otras siete caras que favorece la inversión es Ab3, por 8 frente a 7. Hay 56 líneas a favor del catálogo, una a favor del inverso y 18 empates en esas siete caras. La orientación de la voz sobre Ev7 no explica el resultado de la cara completa. Si se excluye la línea y además se retira cualquiera de las veinte referencias, se conserva la ventaja del inverso.

## B228 · Prueba separada con las cuatro moscas de Ev7

En [B207](copiasEv7.md) se localizaba 090f partiendo del sentido de recitación registrado. Aquí se pregunta qué ocurre si se impone el sentido contrario. Para cada orientación del catálogo de 43 grupos se ensayan las 70 maneras de emparejar las cuatro repeticiones de *te takaure* con cuatro de los ocho 092. La suma de diferencias absolutas de intervalos no penaliza el desplazamiento inicial.

| Evidencia de Ev7 | Catálogo | Inverso |
|---|---:|---:|
| Coincidencias máximas con las veinte referencias ajenas a la serie | 5 | 10 |
| Coste mínimo de las cuatro repeticiones | 3 | 1 |
| Selecciones con ese coste mínimo | 2 | 1 |
| Coste con las nueve voces de B198 frente a los ocho 092 y el 090f | 11 | 1 |

Los costes menores corresponden al mejor ajuste. Las cuatro menciones están incluidas en las nueve. La comparación de nueve es un análisis de sensibilidad. La solución de coste cero de B198 correspondía a otra división de 244.003. El [recitado](https://kohaumotu.org/rongorongo_org/metoro/ev07.html), el [calco](https://commons.wikimedia.org/wiki/File:Barthel_Ev.png) y el [impreso de Ev7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66) permiten contrastar los sentidos.

**Qué prueba.** Los nombres siguen la disposición de las figuras incluso cuando el recorrido difiere del editorial. Esto favorece la identificación local o glosa de figuras frente a la reproducción de un texto continuo en el orden habitual. El método no excluye que el informante supiera nombres convencionales, aprendiera fórmulas o tuviera otra competencia. [Guy, 1999](https://www.persee.fr/doc/jso_0300-953x_1999_num_108_1_2083?pageId=T1_126) objeta el orden de las líneas de Mamari a partir de la serie de noches. Nuestra prueba deja fijo el número de cada renglón y por ello no detecta ese otro problema. [Valério, 2024](https://doi.org/10.1093/oso/9780198908746.003.0011) discute el valor y los límites de las descripciones.

Desde la raíz, `node baston/sentidoKeiti.js tablets.json --verificar`. Se descartan grupos compuestos y dudosos al puntuar las veinte referencias. Las ventanas de la serie conservan los grupos como puestos de distancia. Ni las puntuaciones ni las líneas constituyen ensayos independientes.
