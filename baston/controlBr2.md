# Dos 095x de Br2 y una predicción fallida

**B203–B204 · 28 de diciembre de 2026** · [Predicción registrada](dosParesB.md#contraste-reservado-para-br2) · [Programa](controlBr2.js) · [Todos los repartos](controlBr2.json)

## B203 · La referencia de la luna falla

La pregunta de B202 era si los dos 095x autónomos finales de Br2 coinciden con *nuku* al proyectar desde *marama*, comprobando la mano 006 con *rima*. En [el recitado impreso de Br2, p. 173](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=5) solo hay una mención de *marama*, W30. El último grupo 022, dentro de 017 – 022 – 430, está seis y dos puestos después de los 095x. La mano está cuatro puestos antes de 022.

| Referencia de escritura | D1 | D2 | Voz proyectada desde W30 | Resultado |
|---|---:|---:|---:|---|
| Primer 095x suelto | G32 | G33 | W24 | Sin *nuku* |
| 006 | G34 | G35 | W26 | Sin *rima* |
| Segundo 095x suelto | G36 | G37 | W28 | Sin *nuku* |
| 022 | G38 | G39 | W30 | Fijado por hipótesis |

**Falla también el control de la mano.** No queda validado el marco en el que se preguntaba por *nuku*. [B34](anclasBr.md) ya había observado dos veces la secuencia 017 – 022 – 430 en Br2 frente a *kokoti* o *kotia*, *vero* y *moa*. Aquí 022 se situaba junto a *vero*. Tratar todo 022 como luna daña la alineación.

Se conserva la exclusión del compuesto 059f.095x de G27 en D1. D2 separa sus componentes y también ofrece un 095 en G28. Se trabaja con los dos últimos 095 autónomos anteriores al 022, como indicaba la pregunta. Las letras proceden de [Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). El [recitado web](https://kohaumotu.org/rongorongo_org/metoro/br02.html) reúne W9 y W10 en su novena entrada. Los índices web posteriores son una unidad menores que los de aquí, como explica [R115](../mamari/marcoBr2.md).

## B204 · Qué se recupera con otras referencias

Este análisis se hizo **después de ver el fallo**. Se empareja el último 002, integrado en 360.002, con la última mención de *maitaki*. La última mano 006 se empareja con el último *rima*. Se adopta el segundo final de B34. Ninguna referencia se eligió a ciegas. Las posiciones de ambos lados coinciden entre ediciones una vez aplicado el desplazamiento de un grupo en D2.

| D1 / D2 | Grafía | W | Expresión o palabra |
|---|---|---|---|
| 30 / 31 | 360.002 | 34 | *maitaki* |
| 32 / 33 | **095x** | **36** | *i te nuku roa* |
| 34 / 35 | 006 | 38 | *rima* |
| 35 / 36 | 208.073f | 39 o 39–40 | Comienza con *ki te ariki* |
| 36 / 37 | **095x** | **40–41 o 41** | Termina con *kua hanau* |
| 37 / 38 | 017 | 42 | *kotia* |
| 38 / 39 | 022 | 43 | *vero* |
| 39 / 40 | 430 | 44 | *moa* |

Se reparten en orden de uno a tres segmentos por grupo, con los extremos fijados. Entre W34 y W38 quedan tres grupos para tres segmentos. Solo el primer 095x recibe *nuku*. Entre W38 y W42 hay dos grupos para tres segmentos. El segundo 095x recibe W41 en los dos repartos completos **por estar al final del intervalo**. Si se permite dejar W41 sin asignar, recibe W40, que contiene *heu*. Los tres *nuku* de la línea, W30, W31 y W36, ya han pasado antes de W38. Aceptar la referencia de la mano basta para excluir *nuku* del segundo puesto en un reparto ordenado.

### Control del alcance

Fuera de Br2 hay 21 segmentos con *hanau* en 13 líneas. De las 21 líneas restantes que contienen al menos un 095 autónomo, solo Br8, Bv8 y Aa8 tienen además *hanau*. En Br6 hay un 095 dentro de un compuesto. Son coincidencias de línea y **no** emparejamientos. El recuento incluye todas las variantes del número en la matriz. Las dos ediciones dan 28 y 26 grupos autónomos respectivamente fuera de Br2.

Se retiene un nuevo contexto para *nuku* condicionado a dos referencias y un contraejemplo a la regla de lectura obligatoria. **No hay base para traducir 095x por nacimiento** ni para llevar esta observación a 076. La hipótesis inicial sigue registrada como fallida.

Desde la raíz, `node baston/controlBr2.js --verificar`. Los códigos de las voces se cotejan con el impreso. G y W comienzan en uno y siguen el sentido del recitado.
