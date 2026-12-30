# B437. Dónde alternan los códigos 001 y 011 en P, H y Q

29 de diciembre de 2026 · [Programa](copiasOnce.js) · [Resultados](copiasOnce.json) · [Comparación local anterior](parientes.md)

En tres pasajes se sostiene **001 en P frente a 011 en H o Q** al ocultar ambos números y al cambiar la unidad de alineación. En otro pasaje las tres piezas conservan 011. Cuatro de los 39 grupos simples de P de estas dos familias son 011, de modo que una regla fija para toda la pieza falla. Ninguno de estos pasajes cuenta con recitado de Metoro. No permiten elegir entre diferencia léxica, variante de copia y variante gráfica, ni asignar *henua*.

**Límite de la transcripción.** El [apéndice de Davletshin, p. 135](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/522/385#page=40) incluye entre las formas rayadas Pr6:8 y Pv4:7 según su numeración. También trata la serie de Pr7. Las posiciones se tienen que cotejar por el entorno, pues el recuento de grupos difiere. Dos códigos distintos pueden encubrir el mismo rasgo físico. Ver [B438](impresoOnce.md) antes de atribuir estas tres diferencias al escriba de P.

## Tres pasajes, sin multiplicar testigos

| P | Otro testigo | Apoyos a izquierda y derecha en grupos | En componentes | Tercera pieza |
|---|---|---|---|---|
| Pr6 #8 | Qr6 #10 | 3 y 13 | 4 y 16 | Hr6 #41 tiene 011 y coincide con Q en ambas pruebas. Frente a P hay empate por componentes. |
| Pv3 #19 | Qv4 #4 | 11 y 10 | 12 y 15 | H da un hueco de alineación en zona dañada. |
| Pv4 #7 | Hv1 #26 | 7 y 14 | 8 y 14 | Qv4 #32 tiene 011, pero también cabe un hueco. |

El primer caso amplía [B423](parientes.md). Tras 431d–200–276, P tiene 001–382a–090af–382a y Q tiene 011–385–090f–385. El cambio de 382 a 385 en las dos posiciones impide atribuir la diferencia del pasaje solo a 001. Al subir el mínimo de tres a cinco apoyos a cada lado en ambas pruebas solo quedan los dos casos del verso.

Pv3 #32 y Pv4 #7 son dos repeticiones **dentro de P** de 600–027–700c–X–078y.308. La primera tiene 011 y continúa por 034d–021d–021d. La segunda tiene 001 y continúa por 034c–607.006h.078. Por componentes, la primera se alinea con Qv4 #17, también 011. Por grupos hay empate. El hueco en H para Pv3 #32 cae cerca de Hv1 #9, transcrito como 011 con duda. Una laguna puede ocupar un solo grupo en el archivo y representar una extensión física desconocida. Los huecos de alineación no demuestran omisiones del escriba.

## Una combinación mixta en la misma serie

Pr7 #9, Hr7 #39 y Qr7 #24 conservan 011 antes de 007–004–600. Unos grupos después cambia el reparto en dos compuestos consecutivos.

| Pasaje | Grupo anterior | Grupo con final 095j.003a | Siguiente |
|---|---|---|---|
| Pr7 #16–17 | 600.**001** | **001**.095j.003a | 600as.009 |
| Hr7 #46–47 | 605.**011** | **011**.095j.003a | 401s.009kh |
| Qr7 #32–33 | 400.**011** | **001**.095j.003a | 400.009h |

En Q dos posiciones contiguas llevan números distintos en esta edición. En las trece piezas del archivo hay un cuarto grupo de este tipo en Qr8 #9, precedido por 281 y seguido por 011. Para la serie de la tabla, P y H coinciden en posición al alinear grupos, P y Q al alinear componentes. Ningún contraste de esta serie cumple los dos criterios de posición a la vez. No se suma a los tres pasajes anteriores.

## Controles y límites

| Origen y destino | Centros simples 001 u 011 de origen | Igual número base | 001 frente a 011 | Otro número | Sin resolver |
|---|---:|---:|---:|---:|---:|
| P hacia H | 39 | 12 | 1 | 1 | 25 |
| P hacia Q | 39 | 4 | 2 | 0 | 33 |
| H hacia Q | 29 | 5 | 0 | 0 | 24 |

Las filas comparten posiciones. Los 26 centros de Q se evalúan también en sentido inverso en el archivo de resultados. En los tres pares resueltos que alternan, el número de P es siempre 001. El posible reverso Pv11 #14 con 011 frente a Hv10 #1 con 001 lleva duda en H, tiene solo dos apoyos previos por grupos y admite dos posiciones por componentes. La cantidad de casos sin resolver impide deducir una frecuencia de sustitución entre piezas.

- Pr1 #42 frente a Hr1 #52 da 001 frente a 004 en 700–123–X–005j.052–600–123–004–123 al retirar letras y cruzar de Hr1 a Hr2. El 004 siguiente se conserva. Un encaje largo también puede darse con un tercer signo.
- Hv7 #45 frente a Pv9 #14 da 001 frente a 370 por grupos. Al descomponer 370a.093h de H, el 370 encuentra su pareja y 001 queda frente a un hueco.
- Pr11 #19 frente a Qv2 #11 y Pv10 #46 frente a Hv9 #39 solo alternan con posición fija por componentes. En el segundo cambia 001.010 por 011.010.

## Cómo se eligieron los pares

Se usó [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) con la suma de [base.js](base.js). En cada pieza se sigue el orden de las líneas del archivo, primero recto y después verso. Cada # cuenta grupos desde uno dentro del renglón y / cuenta componentes dentro del grupo.

Se alinearon por parejas las tres secuencias completas mediante Needleman–Wunsch. Primero se usaron grupos conservando las uniones, luego componentes separados. Las coincidencias sin letras suman cuatro puntos. Las demás comparaciones restan uno, incluidas las que contienen 001 u 011 en la unidad comparada, aunque sean idénticas. Un grupo ilegible no aporta coincidencias en ninguna prueba. Se probaron costes lineales de uno, dos y tres puntos por hueco. La suma de los valores óptimos antes y después de cada paso permite conservar todos los empates.

Se exige la misma posición en todas las alineaciones óptimas y con los tres costes. Dentro de 25 unidades en ambas piezas se piden tres coincidencias fijas a cada lado, con al menos una a más de cuatro unidades del centro en ambas piezas. Se cuenta una correspondencia simple solo si el grupo legible y su único componente señalan el mismo destino en ambas pruebas. Los umbrales son exploratorios. El orden global supuesto, las lagunas y las uniones editoriales pueden alterar la asignación. El doble filtro mide estabilidad de posición en una sola transcripción.

Verificación con `node cotejo/copiasOnce.js DATOS --verificar`. DATOS contiene el archivo tablets.json enlazado arriba.
