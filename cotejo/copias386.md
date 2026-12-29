# B506 · Dos peces donde cambia el dibujo

29 de diciembre de 2026 · [Criterios](contrastes386.md) · [Programa](copias386.js) · [Sitios, pares y controles](copias386.json)

**En dos versiones de un pasaje se conservan dos posiciones de pez.** La edición digital cambia de 700 a 710. [El impreso distingue 700f de V700f](variantes386.md#precisión-documental-para-la-pareja-de-peces). Es un ejemplo sin voz de Metoro. La copia conserva la pareja. Se ignora si el lector debía decir «dos», un nombre colectivo o una fórmula entera.

| Línea y grupos en D1 | Antes | Dos grupos independientes | Después |
|---|---|---|---|
| Gran Santiago, Hv8 G24–25 | 300 – 067 | 700f – 700f | 084 – 001 – 084 – 306s |
| Gran San Petersburgo, Pv9 G41–42 | 326a – 067 | 710bf – 710bf | 084 – 001 – 084 – 326a |

Se cotejaron las letras en [la edición digital](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). En D2 son Hb8 G24–25 y Pb9 G42–43. El vecino inmediato izquierdo y los tres de la derecha coinciden en cifras. Los siguientes ya difieren. Es otro tramo que el de [los cuatro peces de Hr10 y Qv1](alternanciaIka.md), donde se interponen otros signos entre los animales.

## Qué sobrevive al exigir más contexto

Se extraen series completas por componentes, desde uno hasta todos los peces consecutivos. Se comparan piezas distintas y se exige que al menos una serie sea múltiple. La coincidencia de un vecino a cada lado no demuestra que dos frases sean versiones de una misma. Se registran los límites de grupo sin usarlos para forzar la coincidencia. Un cero, una cifra negativa excluida o un grupo vacío rompe la serie. No se unen renglones.

| Criterio | Series | Múltiples | Pares con al menos un vecino común a cada lado | Con al menos dos por lado |
|---|---:|---:|---:|---:|
| D1, 244 líneas | 318 | 17 | 3 | 0 |
| D1 sumando −700 como pez | 337 | 19 | 3 | 0 |
| D2, 338 líneas | 351 | 20 | 4 | 0 |

- En ambas versiones las otras dos comparaciones parten de **la misma pareja de S**, entre dos 010. En R y E hay un solo 700 entre dos 010. En una pieza se agrupa con el 010 siguiente y en la otra con el anterior. Ningún flanco continúa. Son coincidencias cortas, insuficientes para afirmar que se omitió un pez.
- Solo en D2 aparece Hv9 frente a Pv11, dos 711 frente a uno tras 324, con siete componentes idénticos a la derecha. El pasaje de P empieza en el primer grupo de línea. [El signo y sus vecinos llevan interrogaciones](pecesSerieHP.md) en la edición con letras. La aparente pérdida de un 711 no es un dato seguro.
- En D1, contar también las formas −700 añade una serie triple de Pr10 y una doble de Gv8. No añade correspondencias entre piezas.

El corte estricto queda vacío. La conservación de una pareja entre Hv8 y Pv9 no se generaliza al conjunto del corpus. El número de componentes de catálogo tampoco garantiza el número de animales que un observador distinguiría en el surco.

## Control de orden con 386

Las matrices generales registran 35 componentes 386 cada una, con diferencias de ubicación. En D1 hay siete contactos inmediatos entre 386 y una serie de peces. En D2 hay seis. Tres corresponden a los [ejemplos que motivaron la pregunta](numeroIka.md).

| Fuera de esos tres | Orden en D1 | D2 | Consecuencia |
|---|---|---|---|
| Pr6 G17–18 | 700 – 386 | Pa6 igual | El pez puede preceder a la figura. El paralelo de Hr6 intercala 163 antes de 386. |
| Bastón Ia11 G50–51 | 700 – 386.076 | Ia1 igual | Hay otro contacto inverso, ahora con 076. |
| Bastón Ia10 G52–53 | 386 – 700.076 | Ia2 separa 076 | Un solo 700 después de 386. |
| Bastón Ia08 G11–12 | 386 – 700 | Ia4 tiene 0 – 700 | El primer término depende de la edición. |

Ninguno de esos cuatro entornos externos repite la pareja explícita de Er9 ni el grupo único de Aa7. No se les atribuye voz. Las coordenadas en I siguen cada matriz, no la numeración física de otra edición. En el JSON, `cambios` e `iguales` conservan además los marcos de 386 con ambos vecinos para el examen de sus variantes.

Ejecutar `node cotejo/copias386.js --verificar`.
