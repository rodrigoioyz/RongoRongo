# B563 · Cuando 005 y 069 cambian de sitio también cambia de sitio la expresión de Metoro

29 de diciembre de 2026 · [Programa](inversion069.js) · [Las dos ediciones y los controles](inversion069.json) · [Transcripción de Ca9](../mamari/lecturaCa.md#ca9) · [Transcripción de Cb9](../mamari/lecturaCb.md#cb9)

**En las dos caras de Mamari, 005 acompaña a *te hau tea* y 069 al núcleo *kua puo*. Se invierte su orden dentro del mismo esquema.** El resultado es local. La palabra se buscó al examinar las cabezas de las figuras de la serie 500. No se ha identificado con ello la lectura de un signo en rapanui antiguo.

## La inversión

Se conserva la dirección del recitado de cada línea. Entre las cuatro referencias a 002 hay un 010 en el primer intervalo y dos componentes intercambiados en los dos intervalos restantes.

| Mamari | Después del segundo 002 | Después del tercer 002 |
|---|---|---|
| Ca9, componentes | **005** | **069** |
| Ca9, voz | W22 *te hau tea* | W24 *kua iri kua puo* |
| Cb9, componentes | **069** | **005** |
| Cb9, voz | W24 *tagata kua puo tona mea* | W26 *te hau tea* |

En Ca9 los cuatro 002 se corresponden por orden con *inoino* en W20, 21, 23 y 25. En Cb9, en W22, 23, 25 y 27. La frase del segundo *inoino* varía. Para el 069 se conserva una parte y para el 005 se conserva todo el segmento. Al hacer corresponder los primeros intervalos variables entre sí, y luego los segundos entre sí, no hay palabras compartidas. Al cruzarlos se recuperan [16,196] y [3,66,189], respectivamente en el orden de Cb9. Entre esos intervalos cambia algo más que el orden de las frases, por lo que no se propone una traducción literal completa.

## Cómo se buscaron los lugares

1. En las 83 líneas con voz se buscó en los componentes la sucesión 002–010–002–X–002–Y–002. Se enmascararon X e Y y se exigió que todos los componentes fueran legibles. Solo aparecen Ca9 y Cb9. Al dejar libre también el 010 entra Er5, con 670, 200 y 431.
2. En las 83 recitaciones, por separado, se buscaron segmentos con *inoino* en las posiciones 0, 1, 3 y 5 contadas desde cualquier inicio. Solo se recuperan las mismas dos líneas sin usar *puo*, *hau* ni *tea*. No se exige que las demás posiciones carezcan de *inoino*.
3. Como comprobación más amplia se dejó libre también la identidad de la referencia gráfica. Hay 38 ventanas legibles de siete componentes con la misma forma en las posiciones 1, 3, 5 y 7 en cada edición. Solo **un par entre líneas** conserva esa forma y permuta dos valores distintos en las posiciones 4 y 6, incluso sin exigir que coincida la posición 2. Es Ca9/Cb9. En la voz se enumeraron todas las palabras repetidas con las mismas distancias entre segmentos que en el punto 2. El artículo *te* también cumple el patrón en ambos pasajes y en otros sitios. No proporciona otra confirmación.

El patrón se escogió tras ver ambos pasajes. La búsqueda no usó la identidad de los dos huecos para encontrar las líneas, pero la selección del esquema es retrospectiva. La unicidad es relativa a esta definición, sin valor de probabilidad de azar. Es **una inversión en una pieza**, con dos transcripciones de cada cara.

## Diferencia de agrupación

En Ca9, 069 ocupa el grupo 25 y 005 el 23 en las dos matrices. En Cb9, D1 imprime 010.002.069 en G22 y 005 en G24. D2 da 010.002 en G22, 069 en G23 y 005 en G25. Aunque los grupos cambian, los componentes conservan el orden. No se infiere que 069 fuese una palabra independiente en las dos posiciones.

## Fuentes y antecedentes

[Barthel, 1958, transcripciones, pp. 51–52](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=9), [índice de 069, p. 107](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=26), [recitado de Cb9, IX](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=24) y [Ca9, XX](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26). El proyecto ya había tratado [005](../experimentos/Funcion_005.js) y [002 en Ca10](kioreGesto.md). El contraste de este registro es la inversión y su relación con 069.

Ejecutar `node cotejo/inversion069.js --verificar`. En el JSON *inicio* gráfico cuenta componentes desde 1, y *inicio* oral cuenta segmentos originales W. Se utiliza la [capa principal del recitado](../baston/notasRecitado.js).
