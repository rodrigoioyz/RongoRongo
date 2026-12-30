# B465 · Lo que se puede predecir de 010 fuera de Aa5

29 de diciembre de 2026 · [Plan](planCierre.md) · [Programa](diezCierre.js) · [Resultados por edición](diezCierre.json)

**Al apartar Aa5, los grupos que terminan en 010 se acercan a las expresiones con *huki* más de lo esperado por su distribución dentro de las líneas.** La asociación con la forma concreta *hokohuki* se concentra en otras tablillas. En Tahua es débil. Y aunque se aceptara la asociación de 010 con W46, [los dos repartos de B456](segundoDoble.md) ya incluyen W46 en el grupo. No deciden quién recibe W45.

## Control de posición

Se excluye toda Aa5. Se toman grupos de al menos dos componentes sin incógnitas que acaban en 010. Para el grupo G de una línea de m grupos y n segmentos orales se usa el centro proporcional `1 + floor((G − 0.5) n / m)`. Se registra si hay una mención en ese lugar o a un segmento de distancia. El control desplaza el conjunto entero de aciertos posibles por todos los desplazamientos circulares de cada línea. Conserva el tamaño de las agrupaciones, las repeticiones y la cantidad de candidatos. Ninguna ventana observada atraviesa el extremo de la línea.

| Objetivo y margen | D1, observados / grupos | Media al desplazar | D2, observados / grupos | Media al desplazar |
|---|---:|---:|---:|---:|
| *hokohuki*, centro | 4/35 | 1,34 | 5/34 | 1,31 |
| *hokohuki*, ±1 | 9/35 | 3,65 | 10/34 | 3,54 |
| Igual, retirando grupos con 004 o 022 | 7/32 | 3,00 | 8/31 | 2,89 |
| *hokohuki* o *huki*, centro | 10/35 | 2,13 | 10/34 | 2,00 |
| *hokohuki* o *huki*, ±1 | 17/35 | 5,72 | 17/34 | 5,38 |

Con margen de uno, de los nueve aciertos con 176 en D1, cinco proceden de Keiti y tres de Mamari. **Tahua aporta 1/10 y Aruku Kurenga 0/9**. D2 da 2/10 y 0/8 en estas últimas dos piezas. Si en lugar del compuesto se busca 004 simple o 022 simple en D1, se obtienen 25/77 y 20/81 en el mismo margen. Los tres tipos están relacionados con esa familia de glosas en [Barthel, tabla c](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=36). Ninguno permite reconstruir por sí solo el signo desde la palabra.

La etiqueta oral 110 designa *huki* en la matriz de voz. No es el signo 110. El JSON registra también la cola superior bajo giros independientes por línea. Es un control exploratorio sin corregir por las diversas selecciones, sin independencia entre las copias y sin interpretación como probabilidad de traducción.

## ¿Puede 008 absorber *no te henua*?

Fuera de Aa5, los lugares proporcionales de 008 simple se acercan a *hetu* o *hetuu* en 6/32 en D1 y 6/35 en D2 con margen de uno. Hay también asociaciones con otra voz, código 174. Se controla aparte, sin margen, si cualquiera de los segmentos con 184 o 427 contiene 6 (*henua*) o si lo contiene el siguiente. **Solo Aa5 W44–45 cumple el criterio en las 83 líneas**. Las otras secuencias de 008 simple ante un grupo que empieza con barra, Ab4 y Aa1, no presentan esa combinación oral en toda la línea. No hay un segundo caso con el que medir si Metoro habitualmente añadía *henua* a la mención de *hetu*.

Reproducción con `node cotejo/diezCierre.js --verificar`. Solo el control de contigüidad final reincorpora Aa5. Para la dirección de Keiti véase [B227–B228](../baston/sentidoKeiti.md).
