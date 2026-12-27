# Tres distancias entre 017 y los signos 040 y 041

**B45 · 27 de diciembre de 2026** · [Punto de partida B43](marcoAa6.md) · [B32](koti.md) · [Programa](dosLunas.js) · [Datos](dosLunas.json)

**En Mamari, las tres veces que hay un 017 a dos puestos de 040 o 041, también hay un segmento con *kotia* a dos de *marama* en la misma dirección.** Dos casos motivaron la búsqueda. El tercero, en sentido inverso, surgió al retirar la exigencia del signo central 325. Los tres ya contribuían a las siete coincidencias de B32. El dato nuevo es el orden relativo de dos señales, sin usar la posición proporcional de 017.

| Línea | Transcripción de Barthel | Voz de Metoro, términos seleccionados en orden | Distancia desde 017 y desde *kotia* |
|---|---|---|---:|
| Ca9, G9–11 y W8–10 | 017 – 325y – 041 | *kotia* · *rere* · *marama* | +2 |
| Cb14, G8–10 y W9–11 | 017 – V325 – 040 | *kotia hia* · *haro* · *marama* | +2 |
| Cb6, G5–7 y W5–7 | 041 – 091 – 017 | *marama* · *ihe tamaiti* · *kotia* | −2 |

Fuentes de la inscripción en [Barthel, Ca9, Cb6 y Cb14](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=61) y del [registro oral, secciones XX, VI y XIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=24). Los términos centrales son distintos. Se conservan tanto la reflexión de 325 en Ca9 como la variante de Cb14. Las figuras 040 y 041 se agrupan para esta prueba, sin afirmar que sean idénticas ni que aquí se esté registrando un calendario.

## Qué se encontró al dejar los extremos libres

En M hay solo dos secuencias con un grupo anterior a 325 seguido de 040 o 041 simples. El anterior es 017 en ambas. Sin exigir 325, de 121 y 125 tríos legibles terminados en 040 o 041, solo esos dos comienzan por 017. En las líneas con voz son 2/79 y 2/81. En 93 lugares de O una mención de *marama* dispone de dos segmentos anteriores. En dos de ellos se encuentra *kotia* a esa distancia, precisamente en Ca9 y Cb14. La mención inicial de *marama* en Ca9 carece de dos segmentos anteriores. En Cb14 también hay un *marama* en W3, con una voz diferente en W1, y un 040 anterior en G3. La serie de Cb14 se puede ordenar por las dos menciones.

El orden inverso estricto 040/041 – 325 – X no aparece. En la voz sí aparece *marama* dos segmentos antes de *kotia*, una sola vez. En esa línea, Cb6, se encuentra 091 entre las dos figuras. D1 da un 017 suelto y D2 un grupo 017.000, por lo que un filtro de grupos íntegros no lo recuperaría en D2. La [transcripción impresa de Cb6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=62) da 017 y después 222. Se cuenta el mismo lugar una vez, conservando la discrepancia.

Como control posterior se examinaron las distancias de uno a tres puestos en ambos sentidos en las 83 líneas de O. A un extremo se admitieron grupos que contienen 016 o 017, incluso los dudosos de la matriz, y al otro 040 o 041 simples. En paralelo se contrastaron *koti*, *kokoti* o *kotia* frente a *marama*. Solo se obtuvieron los tres lugares de la tabla en cada lado. No se cambió la orientación oral de O ni se cruzaron líneas.

## Alcance

Una yuxtaposición variable puede ir acompañada de dos términos reconocibles en la voz. Es más específico que encontrar las palabras en la misma línea. La muestra procede de una sola tablilla y un solo recitador. Ni el número de tríos ni el de ventanas orales equivale al número de ensayos independientes. Queda abierta la posibilidad de que la recitación reconozca los dibujos o utilice una fórmula memorizada. El resultado no respalda una pronunciación única de 017 frente a los cruces de [B34](anclasBr.md) y [B40](anclasBv8.md).

Para replicar ejecutar `node baston/dosLunas.js --verificar`. Los índices de las listas de marcos cuentan desde el primer lugar del trío y los de distancias desde el signo o la forma oral de interés.

## Comprobación fijada para B46

Ocultar las palabras de los puestos a dos lugares de cada 040 o 041 simple y decidir qué mención de *marama* se usa únicamente por su distancia proporcional al grupo 040 o 041. Exigir que quepa el desplazamiento correspondiente, conservar todos los empates y no permitir pasar de línea. Examinar qué palabra común queda al destapar los tres puestos asociados a 017 y controlar todos los demás signos que aparezcan en tres o más líneas en esas posiciones. Separar la versión con 017.000 en Cb6. Mantener los signos en sus propias líneas y girar únicamente la presencia de la voz candidata respecto de los lugares proyectados para documentar la sensibilidad a la posición. El candidato y la distancia ya están seleccionados. No tratar este control como prueba estadística de desciframiento.
