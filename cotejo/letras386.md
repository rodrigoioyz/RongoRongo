# B517 · Qué cambia al respetar los sufijos de Aa3

29 de diciembre de 2026 · [Ventana de tres referencias en B516](insercion386.md) · [Código](letras386.js) · [Resultados](letras386.json)

**La coincidencia completa de cuatro grupos en torno al pez desaparece al respetar las letras.** En las dos secuencias se repiten literalmente los dos grupos de la derecha. A la izquierda cambian detalles de las dos figuras.

| Pasaje | Primer grupo | Segundo | Pez | Dos grupos siguientes |
|---|---|---|---|---|
| Aa3 G16–19 | 316a | 631 | — | 600.075 – 600.007 |
| Aa3 G25–29 | 316 | 631a | 700 | 600.075 – 600.007 |

La [edición con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) permite probar la dependencia de cada decisión por separado. En sus 230 renglones se obtienen 165 grupos simples 700, 710 o 711 con dos posiciones disponibles por lado y sin marcas de duda en el pez. Se excluyen del emparejamiento los vecinos desconocidos, incompletos o con interrogación o exclamación. Se requieren dos ventanas que no compartan grupos. No se cambian separadores ni se mueven signos.

| Condición de igualdad | Pares con los cuatro vecinos |
|---|---:|
| Letras exactas | 0 |
| Omitir solo sufijos de 316 | 0 |
| Omitir solo sufijos de 631 | 0 |
| Omitir los sufijos alfabéticos en general | 1, Aa3 |

La comparación entre ambas secuencias es válida al nivel de las familias del catálogo. A nivel fino hay más diferencias que la presencia del pez. La identificación del tramo largo por el orden de tres menciones de aves en [B516](insercion386.md) se conserva si se acepta la familia 631 para *moa*. No se puede inferir que agregar un 700 haya agregado el verbo a una oración idéntica.

Para repetir, guardar el [JSON de la revisión fijada](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) como `tablets.json` en una carpeta DATOS y ejecutar `node cotejo/letras386.js DATOS --verificar`. [base.js](base.js) comprueba la huella. Este control es independiente de las dos matrices en cuanto al detalle conservado, pero las transcripciones remiten a la misma tablilla.
