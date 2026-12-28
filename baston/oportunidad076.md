# El cero junto a 076 era probable incluso si las posiciones fueran ajenas

**B179 · 27 de diciembre de 2026** · [Regla](separarHanau.md) · [Programa](oportunidad076.js) · [Todos los desplazamientos](oportunidad076.json)

En Bv5 y Er8 se conservó el número de grupos y sus distancias circulares. Para cada giro se volvieron a contar las proximidades a *hanau* en las posiciones de [B178](separarHanau.md), sin envolver el margen al final de la línea. Se multiplicaron las fracciones de ceros de ambas líneas bajo giros uniformes independientes. Las demás líneas fuera de Aa8 no tienen oportunidad de coincidencia y aportan un factor uno.

| Edición y distancia | Giros sin aciertos Bv5 | Giros sin aciertos Er8 | Proporción conjunta de ceros |
|---|---:|---:|---:|
| D1, centro | 38/40 | 34/35 | 92,3 % |
| D2, centro | 39/40 | 33/34 | 94,6 % |
| D1, hasta un grupo | 34/40 | 32/35 | 77,7 % |
| D2, hasta un grupo | 37/40 | 31/34 | 84,3 % |

Los ceros observados son habituales bajo esta comparación. Las proporciones no estiman la probabilidad de que el compuesto signifique nacimiento. Las líneas reales tienen estructura y los giros no la preservan en los extremos.

## El orden proporciona otro control

Para que un grupo terminado en 076 corresponda al segmento buscado, una palabra **posterior** con ancla gráfica tendría que conservar un lugar a continuación. Se escogieron tras leer las líneas las asociaciones siguientes. El programa comprueba si todas las posiciones del componente quedan antes del primer compuesto terminado en 076. No supone que se escriban todas las palabras.

* En [Bv5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=189), después de W24 están *maitaki* W32, *rima* W35 y *toki* W46. Los últimos 002, 006 y 063 están respectivamente en G27, G30 y G36 de ambas matrices. El primer compuesto está en G37. **Basta que una de esas menciones se represente mediante su candidato** para situar el compuesto demasiado tarde.
* En [Er8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=29), a W27 le siguen *ragi* W29 y tres *kiore* W31, W33 y W43. El único 009 está en G22 / G21 y el último 380 en G32 / G31. El compuesto 470.076 está en G34 / G33. Hay siete *kiore* frente a cuatro grupos con 380, así que no se impone un emparejamiento completo.

Es un control condicional de posición. Omitir todas esas asociaciones posteriores dejaría libre el encaje. El bajo número de oportunidades impide trasladar esta observación al conjunto del Bastón.

## Una repetición que permite contrastar dos tablillas

En [Aa8 W96](https://www.kohaumotu.org/rongorongo_org/metoro/aa08.html) y Bv5 W24 coinciden íntegramente los cuatro códigos de *mai tae hanau hia*. En Bv5 W23 aparece justo antes *mai tae tupu hia*. En Er8 W27 cambia el comienzo. La cercanía de *tupu* y *hanau* en Bv5 justifica estudiar la diferencia entre las dos expresiones. No basta para trasladar allí la acepción de embarazo del [relato de Nga-ara](tresAcciones.md).

Para contrastar la copia completa en Aa8 y Bv5 se tomarán **todos** los grupos interiores entre las dos referencias 002 de Bv5 que rodean W24 y entre 095 y cada 002 posterior en Aa8 que pueda recoger W98. Separar 002 íntegro y como componente. Preservar las alternativas de W94 y W95 para *nuku*. Buscar un grupo completo común, después algún componente común. No exigir que la posición proporcional sea exacta. Este contraste se elige después de observar ambas secuencias y no incluye familias de formas parecidas.

`node baston/oportunidad076.js I.csv --verificar`
