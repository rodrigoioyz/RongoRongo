# B738 · ¿Se repite en el Bastón la secuencia dibujada para Tori 4?

30 de diciembre de 2026 · [Fragmento y límites de atribución](tori4.md) · [Resumen numérico](tori4Resumen.tsv) · [Programa](tori4.cjs) · [Índice](../INDICE.md)

**Actualización B739.** Se recuperó [la fotografía publicada de Tori 4](fotoTori4.md), con los cinco renglones. También se localizó una referencia de 2021 a las líneas 4–5. Las limitaciones de acceso indicadas abajo corresponden a la etapa anterior.

**En torno a 71 barras comprobables del Bastón, ninguna ventana de seis componentes reproduce las dos repeticiones del fragmento.** En cambio, cuando se prescinde de la barra se obtienen ejemplos en varias tablillas. El resultado descarta una coincidencia exacta bajo las condiciones de esta prueba. La procedencia de la línea 3 sigue abierta.

## Una pregunta comprobable sin traducir

La [figura 3 de la p. 40 de Rjabchikov](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=40) da seis números y un trazo vertical. Sustituir cada número distinto por una letra local da **A A B C │ D C**. Se buscan dos repeticiones, una en las posiciones 1 y 2, la otra en 4 y 6. Para el perfil completo se exigen cuatro valores distintos. Las letras no designan cuadernos ni tablillas. Ningún número del autor se convierte directamente en un código del corpus. No interviene una lectura oral.

La prueba es deliberadamente condicional. Una barra del dibujo puede ser un trazo de otro signo. Dos dibujos con el mismo número pueden recibir códigos distintos. Basta que falle una de estas premisas para perder un paralelo real. Se evalúan por separado la ausencia de barra, el cambio de sentido, la conservación de sufijos y la agrupación de variantes.

## Las barras registradas

La transcripción T tiene 244 líneas. Sus 97 marcas explícitas de tipo `999`, `999h` o `999t` se encuentran en el Bastón. Son anotaciones del archivo. La prueba no supone que esas sean todas las rayas verticales de las maderas. Cuando una marca comparte campo con otros signos se la coloca antes del primer componente, como en `Ia05#39`.

| Orden de la transcripción | Cuatro antes y dos después | 1 = 2 | 4 = 6 | Ambas | Cuatro valores con ambas |
|---|---:|---:|---:|---:|---:|
| Directo, bases | 61 | 1 | 4 | 0 | 0 |
| Inverso, bases | 66 | 0 | 1 | 0 | 0 |
| Directo, con sufijos | 61 | 1 | 3 | 0 | 0 |
| Inverso, con sufijos | 66 | 0 | 1 | 0 | 0 |

Hay **56 barras utilizables en los dos sentidos**, cinco solo en el directo y diez solo en el inverso. Otras 26 carecen de seis componentes válidos en esa distribución. Las 127 ventanas corresponden a 71 barras distintas. Los dos recorridos no son réplicas independientes. Invertir recorre los componentes en el orden contrario, sin rotar sus dibujos.

- [Cobertura completa](tori4Cobertura.tsv) indica cuántos componentes válidos hay a cada lado, hasta cuatro, y la admisión en cada dirección.
- [Las 127 ventanas](tori4Barras.tsv) conservan la marca, los sufijos y las uniones. Los cuatro primeros elementos de `serie` preceden a la marca según el recorrido.

### Las seis coincidencias parciales

| Marca y recorrido | Observación |
|---|---|
| Ia06#117, directo | Único doble al inicio. La sucesión es `090 090 090 090 │ 009 076`. Repite también el tercer componente, que en el dibujo difiere de los dos primeros. |
| Ia08#23, Ia02#94, Ia14#46 e Ia13#36, directo | En las cuatro, los puestos 4 y 6 tienen base 076. Solo en Ia08#23 cambia el sufijo, de 076f a 076. Ninguna comienza con un par igual. |
| Ia06#7, inverso | Los dos puestos finales que se comparan tienen base 048. Los dos iniciales son 010 y 006. |

Aunque se permita que los dos primeros números correspondan a formas diferentes, la repetición de 4 y 6 solo devuelve esos cinco casos. Si se elimina la segunda igualdad, queda el cuádruple 090. Si se eliminan ambas sin otra restricción se pierde el criterio de identificación.

### Permitir dos formas diferentes para el número 19

Como comprobación adicional se permite que los puestos 4 y 6 sean dos cualesquiera de 430, 431, 630 y 631, siguiendo una agrupación propuesta por [T. Popova, p. 15](https://www.academia.edu/36459792/A_Review_of_Fischer_and_Horleys_Papers_on_the_Rongorongo_Script). Una segunda versión agrega 445 según [otra propuesta de la misma autora](https://www.academia.edu/36408567/A_Review_of_Davletshin_Horley_and_Wieczoreks_Articles_on_the_Rongorongo_Writing). Son hipótesis de clasificación para esta prueba. Ninguna se toma como equivalencia lingüística.

**Cero ventanas con barra** satisfacen cualquiera de las dos agrupaciones, incluso sin exigir el par inicial. En las ventanas continuas de T, 13 por sentido cumplen la condición de familia sola y ninguna conserva además el doble inicial. Los conjuntos quedan explícitos para poder cambiarlos.

## Control sin exigir la marca

Se buscan seis componentes continuos dentro de una línea. En T una marca corta la serie, sin borrarla para pegar sus lados. D1 y D2 son versiones numéricas vinculadas y carecen aquí de una capa equivalente de marcas. No se suman las tres muestras.

| Registro y unidad | Ventanas por sentido | Ambas igualdades, directo / inverso | Cuatro valores, directo / inverso | Además las uniones propuestas |
|---|---:|---:|---:|---:|
| T, base | 9.900 | 28 / 39 | 9 / 13 | 0 / 0 |
| T, forma con sufijos | 9.900 | 23 / 30 | 8 / 14 | 0 / 0 |
| D1, base | 10.036 | 28 / 39 | 9 / 13 | 0 / 0 |
| D2, base | 10.694 | 31 / 39 | 10 / 13 | 0 / 0 |

El requisito de cuatro valores distintos explica por qué los sufijos pueden aumentar el recuento inverso al distinguir valores previamente iguales. Las uniones se ensayan solo si cada guion del autor se interpreta como dos componentes del mismo campo. La cadena `10100` significa que 1–2 y 3–4 comparten campo y que los demás límites son separaciones. No se presupone que el autor y las ediciones segmenten igual.

Dos controles positivos están en Mamari. `Ca7#5.1` y `Ca8#17.1` dan `040 040 390 041 378 041`, con 378y en el segundo. Comparten la estructura abstracta, pero tienen uniones `00100` y carecen de la barra. En el propio Bastón solo aparece el perfil de cuatro bases en `Ia09#85.1` en sentido inverso, `090 090 075 076 755 076`, con uniones `00110`. Estos ejemplos muestran por qué la estructura por sí sola no identifica el origen.

[Lista de coincidencias](tori4Coincidencias.tsv). Se incluyen todas las ventanas con las dos igualdades o con doble inicial y familia ampliada. Cada registro conserva sentido, unidad, comienzo, fin y sufijos disponibles. En las coordenadas, `#` introduce el campo y el punto el componente, ambos desde 1. En el [resumen](tori4Resumen.tsv), `inicio` y `final` cuentan cada igualdad por separado, `ambos` las dos, `perfil` exige además cuatro clases. `familia19` y `mas445` examinan solo las posiciones 4 y 6. El prefijo `par_` añade la igualdad inicial.

## Un segundo dibujo de Tori 4 con tres barras

La [fig. 1 de la p. 45](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=45) deja **dos** números entre las primeras dos marcas y **cuatro** entre las dos siguientes. El autor no indica la fila. Se mantiene al margen del recuento de la línea 3 y de la identificación de las líneas 4 y 5.

En T hay 71 tríos de barras consecutivas dentro de una misma línea. Este 71 corresponde a tríos, distinto de las 71 barras utilizables de la prueba principal. Solo **13 tríos** tienen ambos intervalos completamente legibles. Ninguno presenta longitudes 2 y 4 en ningún sentido, contando uniformemente por componentes o por campos.

Para los demás se calcularon mínimos, sin rellenar las lagunas. Si cada campo válido aporta al menos un lugar y los dudosos pueden aportar cero, quedan cinco tríos con espacio posible. Si también se reserva un lugar a cada campo que lleva un numeral de signo identificable, aunque tenga dudas o paréntesis, quedan dos. Se sigue dando longitud mínima cero a los campos que solo marcan pérdida. Son límites inferiores, no reconstrucciones.

| Trío en T | Mínimos en orden del archivo con el segundo criterio | Obstáculo |
|---|---|---|
| Ia09#10, #14, #18 | 2 y 3 | El primer intervalo incluye `000!` y el segundo `(076.)076`. Habría que resolver la laguna y la división interna. |
| Ia05#53, #57, #60 | 3 y 2 | Solo cabe en orden inverso. El tramo breve contiene `406.076?` y `071.078`. Se desconoce si el dibujo agruparía ambas parejas. |

[Todos los tríos](tori4TresBarras.tsv). Las columnas `min` y `oc` recogen los mínimos respectivos. `cabe24` y `cabe42` indican si el primer mínimo permite cada orden. `ocupa24` y `ocupa42` aplican el segundo. Ninguno de estos dos lugares puede aceptarse como fuente sin cotejar los dibujos y el material perdido. Una copia con omisiones, barras añadidas o reagrupaciones entre campos escaparía a la prueba.

## Reproducción

Con Node.js 20 o superior desde la raíz del repositorio, colocar en DATOS los archivos [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) de J. Gregorio de Souza en esas versiones. La [lectura literal](../variantes/literal.cjs) y las [matrices numéricas](../segmentacion/matrices.cjs) usan las comprobaciones de integridad del proyecto.

```sh
node brechas/tori4.cjs DATOS --verificar
```

El [programa](tori4.cjs) verifica cinco tablas. Sin `--verificar` las regenera. En T se conservan fronteras de línea, se apartan campos dudosos, parentéticos, incompletos o con sintaxis no reconocida y se excluyen 0, 128 y números desde 999. Ninguna ventana válida atraviesa una laguna. La estimación adicional de mínimos para los tríos se calcula aparte. Las únicas figuras de referencia para Tori 4 proceden de una publicación secundaria. Recuperar la fotografía puede cambiar la segmentación y obliga a repetir el cotejo.
