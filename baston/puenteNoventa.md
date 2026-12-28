# Ab5 permite predecir una tercera aparición de ihe hakaua a partir de los vecinos

**B171 · 27 de diciembre de 2026** · [Criterio y origen](trazosNoventa.md) · [Programa](puenteNoventa.js) · [Desplazamientos y cinco menciones](puenteNoventa.json)

[B136](anclasAa2.md) ya había situado los dos 090 de Aa2 sobre *ihe hakaua*. Esta vez no se usa Aa2 para ajustar el otro pasaje de Tahua. Ya se sabía que la expresión estaba en Ab5. La prueba es si los signos **anteriores** seleccionan un solo lugar en esa línea sin puntuar la palabra buscada. El número W es un índice de la matriz oral del proyecto. No coincide necesariamente con los números marginales de otra edición.

| En Ab5 | Primero | Segundo | Tercero | Cuarto | Se reserva |
|---|---|---|---|---|---|
| D1, G60–64 | 739 | 700 | 739 | 006 | 090 |
| D2, G59–63 | 739 | 700 | 739 | 006 | 090 |
| Recitado, W78–82 | *e haha* | *ma te ika* | *e haha* | *ma te rima* | *ihe hakaua* |

Se ensayaron todas las posiciones que admiten cuatro segmentos anteriores dentro de la línea. El pez 700 y la repetición entre el primer y el tercer segmento dejan dos posibilidades, W66 y W82. La mano 006 ante *rima* permite W82 y W94. **Únicamente W82 satisface a la vez las tres condiciones.** Las palabras reservadas tienen los mismos códigos orales 95 y 280 que Aa2 W36 y W38. El 280 oral no guarda relación numérica con el glifo 280.

## Qué ocurre en las otras dos líneas con el mismo vecino

| Lugar | Grupos anteriores | Segmento previsto | Evaluación |
|---|---|---|---|
| Ab6, G7 | 086 – 739 – 700 – 006 | W7, *e nuku* | Los vecinos fijan W7. D1 registra cero, D2 dice 090 y [Barthel, p. 46](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=4) marca 90 con duda. Es una objeción a una equivalencia automática. |
| Er4, D1 G21 y D2 G22 | 739 – 027 – 739 – 006 | W28, *te ua* | En el criterio estricto no hay solución. El criterio ampliado acepta el comienzo compartido *te vaha* con un modificador adicional en uno de los dos segmentos. Solo así da W28. |

El criterio general exige la mano más el pez o una repetición literal entre el cuarto y el segundo grupo hacia atrás. En Er4 se registra aparte la coincidencia de los dos primeros códigos de esos segmentos. Se añade tras observar la diferencia. Que *ua* sea la parte final de *hakaua* no autoriza a dividir la palabra. No se cuenta como un acierto.

## Control de las fuentes

* Códigos gráficos del impreso en [Aa2, p. 44](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=2), [Ab5 y Ab6, p. 46](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=4), [Er4, p. 54](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=12). En Ab5 el impreso marca V en los dos 739. El 090 carece de f en los tres ejemplos de *ihe hakaua*.
* [Ab5 en Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=16), [otra presentación de Ab5](https://kohaumotu.org/rongorongo_org/metoro/ab05.html), [Ab6](https://www.kohaumotu.org/rongorongo_org/metoro/ab06.html), [Er4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28). Para Aa2 la página impresa de Barthel es la **186**, página 18 del archivo, con el número marginal 198 de la fuente. La indicación anterior que remitía a la p. 198 de Barthel confunde las dos numeraciones. [Ubicación corregida](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=18).
* Las cinco apariciones del código oral 280 se distribuyen entre Aa2 dos veces, Ab5, Cb4 y Bv3. Solo las tres de Tahua tienen exactamente la expresión de dos palabras. Se mantienen separadas las otras dos. La búsqueda por línea emplea la misma lista oral en D1 y D2. El testimonio de Metoro sigue siendo uno.

## Comprobación de los otros dos lugares

En Cb4 se observan 001 y 007 contiguos después del candidato y una misma composición 380.001 a ambos lados del tramo. Buscar todos los lugares con *henua* y *rei* en ese orden y controlar ambos lados con la reiteración de *kiore* y *henua*. En Bv3 hay dos 022 separados por cinco puestos en la zona de interés y dos frases de *marama* con la misma separación. Comprobar si ese emparejamiento es único y qué signo ocupa el siguiente puesto después del primer 022. Se está contrastando una asociación vista al inspeccionar los vecinos. Se mantendrá explícito cualquier competidor.

`node baston/puenteNoventa.js I.csv --verificar`
