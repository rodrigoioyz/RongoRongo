# ¿Qué voz comparten los puestos señalados por 040 y 041?

**B46 · 27 de diciembre de 2026** · [Criterio previo al recuento](dosLunas.md#comprobación-fijada-para-b46) · [Programa](vozLunas.js) · [Datos](vozLunas.json)

**La única palabra común al proyectar los tres puestos de 017 desde las menciones de *marama* es *kotia*.** El procedimiento elige el punto de partida mirando solo *marama*. La distancia de dos se fijó tras ver los ejemplos. Los tres provienen de Mamari. No son una prueba externa de la lectura.

## Localización

Para cada 040 o 041 simple se busca la mención de *marama* más próxima a su centro proporcional continuo. Se requiere que quepa el desplazamiento oral de dos puestos con el signo correspondiente. Se conservan los empates y se usa la intersección de sus palabras, aunque no se produjo ninguno. Los tres grupos gráficos deben estar completos. Se dejan fijos los índices orales incluso cuando el registro tiene apostillas.

| Línea | Signo usado como referencia | Mención elegida | Desplazamiento desde la referencia | Grupo de destino | Voz de destino |
|---|---|---|---:|---|---|
| Cb6 | G5, 041 | W5 | +2 | G7 | W7, *kotia* |
| Cb14 | G10, 040 | W11 | −2 | G8 | W9, *kotia hia* |
| Ca9 | G11, 041 | W10 | −2 | G9 | W8, *kotia* |

D2 estricta pierde Cb6 por 017.000. Se muestran sus resultados con y sin admitir ese grupo a partir de la transcripción de Barthel. La selección de *marama* en Cb14 es posterior a una mención anterior, W3, que queda más lejos del centro. No se ha cambiado la selección para conseguir *kotia*.

## Otros signos bajo el mismo criterio

Se cuentan apariciones de un grupo como destino de una referencia. Un lugar puede tener más de una referencia. Se compara la intersección de sus palabras en **todas** las proyecciones disponibles de un mismo grupo, con un mínimo de tres líneas distintas. Las posiciones sin mención de *marama* utilizable se declaran aparte. Se examinan las 83 líneas de O.

| Matriz | Proyecciones / sin ancla | Grupos distintos con proyección | Grupos en tres o más líneas | Con palabra común |
|---|---:|---:|---:|---|
| D1 | 151 / 8 | 73 | 10 | 017 con *kotia*, 070 con *vai*, 430 con *manu* |
| D2 estricta | 159 / 5 | 76 | 10 | 430 con *manu* |
| D2 admitiendo Cb6 G7 | 160 / 5 | 76 | 11 | 017 con *kotia*, 430 con *manu* |

Las tres posiciones de 430 corresponden a la serie de Ca10–12 ya descrita en [Círculos de Mamari](../informes/Circulos_Mamari.html). No constituyen un nuevo descubrimiento ni una lectura de 430.076. No se obtuvo un 048 simple comparable. El caso de 070, vecino de interés en [Gv3 y T2](lados070.md), merece tratarse aparte. Cb11, Ca10 y Ca9 devuelven *vai*. En Er2, D2 incluye un caso más que da *toki*. [B32](koti.md) recuerda que *toki* no es *koti*.

## Sensibilidad y selección

Una vez fijadas las tres posiciones, se gira la presencia de *kotia* en cada línea y se multiplican las posibilidades. En Cb6 hay dos posiciones favorables de 29, en Cb14 una de 21 y en Ca9 una de 26. Solo **2 de 15 834** combinaciones hacen coincidir esa palabra específica en los tres sitios. Si se pregunta por **cualquier** código común, incluidas las partículas, hay **1836 de 15 834**. Con solo dos líneas de D2 queda 1 de 546 para la forma elegida y 149 de 546 para cualquier código. La segunda cuenta admite elegir la palabra después de ver las tres voces, pero tampoco corrige la selección de signos, anclas o distancias. Estos giros mantienen fijos los destinos y no vuelven a buscar *marama*. Son controles de posición. No miden la probabilidad de que la interpretación sea verdadera.

Ejecutar `node baston/vozLunas.js --verificar`. La voz 86 es *kotia*, la 111 es *vai*, la 40 es *manu* y la 77 es *marama*. Los números orales y los gráficos pertenecen a listas diferentes.

## Control de transferencia para 070

Se ha observado que *vai* aparece en las líneas con 070 simple. Para saber si existe evidencia de ubicación fuera de la serie que dio la pista, excluir Mamari entera y Bv11. Contrastar en ambas ediciones 070 simple y componente de un grupo, sin reutilizar una mención en cada prueba y con giros dentro de cada línea. Usar el radio de B32, luego ±1 y posición exacta. Apartar como control las ventanas con otras bases de la lista *vai* de Barthel a dos grupos o menos. Comprobar cuánto se conserva al pasar al entorno X.076 – 070, y si existe siquiera un ejemplo con recitación de 006.074 – X.076 – 070 antes de trasladar la propuesta a G o T.
