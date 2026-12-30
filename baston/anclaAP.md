# La mano en el lugar de 013 y en el de 200

**B398–B400 · 28 de diciembre de 2026** · [Origen de la comparación](planInformeG.md) · [Código](anclaAP.js) · [Resultados](anclaAP.json)

## B398 · Buscar por el final sin utilizar los cuatro signos discutidos

Se tomaron los intervalos delimitados por dos grupos 22 de la misma línea. Se quitó solo un 15 final, incluso dentro de un grupo, y se conservaron los demás componentes en orden. Un intervalo vacío o incompleto interrumpe la secuencia. El procedimiento busca coincidencias entre números. Conserva aparte la agrupación de cada versión.

Se buscó, en cada edición, el tramo final que en el §4.1 del informe de Rodrigo empieza con 8 y 451 y termina en 553. Se dejaron fuera del criterio 110, 27, 13 y 200. Solo **Aa1 y Pr5** en D1 y las mismas líneas en D2 contienen los cinco intervalos seguidos. Aun sin usar el sexto intervalo para reconocer el tramo, solo esas dos líneas lo completan. El resultado sitúa el borde derecho de los cuatro intervalos variables. Hay más de una forma de emparejar sus interiores si se permiten omisiones.

| N.º del informe | Aa1 en D1 | Pr5 en D1 | Mano en A | Mano en P |
|---:|---|---|---|---|
| 1 | 551.61 | 386.8 – 110 | en 551 y 61 explícito | en 386, forma 6 |
| 2 | 552 | 81.61 – 27 | en 552 | 61 |
| 3 | 551 | 81.61 – 13 | en 551 | 61 |
| 4 | 301.82 | 8.61 – 200 | en 301 | 61 |
| 5 | 8.451 | 8 – 451 | — | — |
| 6 | 5.8 | 5.8 | — | — |
| 7 | 8.6 | 8.6 | 6 | 6 |
| 8 | 8 – 4.64 | 8 – 4.64 | — | — |
| 9 | 553 | 553 | — | — |

D2 invierte 386.8 y el orden interno de 5.8 en las dos versiones donde corresponde. En P el 15 de la séptima entrada va unido en D1 y separado en D2. La tabla empieza después de 554. En el recuento de [B359](bordes13.md) se suma uno a cada número. El dibujo de 451 está unido a 8 en A y va separado en P. Estos detalles impiden leer «misma serie numérica» como «misma agrupación gráfica».

## B399 · Una coincidencia de gesto que no exige traducir el final

[Barthel, 1958, p. 270](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12) incluye **551, 552 y 301** en las ligaduras con 61 y 386 en las de 6. [Krupa, 1972, pp. 19–20](https://orient.sav.sk/wp-content/uploads/aas/1972.pdf#page=19) describe la mano con los dedos hacia el cuerpo y las familias de figuras de frente y de perfil. Se cuenta la presencia de esos rasgos en los códigos pertinentes. El programa no intenta contar dedos ni establecer la anatomía de cada variante.

Si se alinean las cuatro entradas desde el final, **las posiciones que terminan en 27, 13 y 200 en P comparten el rasgo 61 en ambas versiones**, aunque A lo integra en figuras diferentes. El puesto que termina en 110 se aparta del patrón. En P, 386 lleva la otra forma de mano. En A hay 551 junto a un 61 explícito. La semejanza de 61 por sí sola no individualiza las entradas 2, 3 y 4, pues se mantendría con cualquier permutación de esas tres entradas. [R209](../serie022/variantes551.md) ya cotejó 551d con los grupos anteriores a 13 y 200 en Q y P. La coincidencia entre A y P se refiere a un rasgo menor que el grupo completo.

### Qué hay que suponer para convertir 301.82 en 8.61 – 200

Representar la figura 301 como un cuerpo de perfil 300 más el rasgo de mano 61 es una descomposición gráfica. No fija el orden de pronunciación. Para mostrar el coste de la comparación anotamos primero el cuerpo y luego la mano.

| Supuestos adicionales | A en ese orden descriptivo | P | ¿Mismo inventario? | ¿Mismo orden? |
|---|---|---|---|---|
| Ninguno | 300 61 82 | 8 61 200 | no | no |
| Equiparar solo las cabezas | 200 61 82 | 8 61 200 | no | no |
| Equiparar solo 82 con 8 | 300 61 8 | 8 61 200 | no | no |
| Admitir ambas equivalencias | 200 61 8 | 8 61 200 | sí | no |

Incluso el último renglón exige además ignorar la división de grupos. **El impreso de A da 301.8.** En esa fuente ya no hace falta equiparar 82 con 8. [B404 comprueba ambos escenarios y busca una repetición con cualquier otro acompañante](otraMano.md). En el resto de la matriz no se encuentra otra combinación exacta de una figura 200 o 300, la mano 61 y 8 u 82 en uno o dos grupos contiguos, admitiendo 201 y 301 como figuras con esa mano. El único caso adicional más amplio es Qb4 #27 de D2, `94.301.48.8`. Sobran 94 y 48. Las ventanas que ya contienen una coincidencia menor se cuentan solo una vez. Se exige que todos los componentes sean conocidos.

## B400 · Comprobar las dos equivalencias por separado

En cada grupo se oculta un componente y se exigen idénticos los demás componentes, el orden y los dos grupos vecinos, todos legibles. Se cuenta cada marco distinto una vez. La unidad es un componente dentro de su contexto, no una palabra.

| Par | Marcos comunes D1 | Marcos comunes D2 | Lugares |
|---|---:|---:|---|
| 8 y 82 | 1 | 1 | Pr5 #55 y Hr6 #9, D2 Pa5 #54 y Ha6 #9 |
| 200 y 300 | 0 | 2 | Solo D2, los dos paralelos de abajo |
| 200 y 301 | 0 | 0 | — |
| 200 y 201 | 0 | 0 | — |
| 300 y 301 | 0 | 0 | — |
| 201 y 301 | 0 | 0 | — |

1. El primer par es `22 – 5.8 – 15` frente a `22 – 5.82 – 15`. D2 invierte los dos componentes en ambas piezas. Con las letras se lee `5:8d` y `5:82bx`, y los 15 también varían. **Es otro puesto de la misma lista**, el sexto del informe. No hay otro ejemplo en un texto independiente que autorice unificar 8 y 82.
2. En D2, Hb4 #25 y Qb7 #17 tienen `209 – [200/300].451 – 84`. En la versión con letras aparece `209dy – 200.451 – 84a` en Hv4 #26, pero `209ak – 300.730? – 84` en Qv7 #16. En Pv6 #26 el 200.451c va seguido por 56a. El [índice de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=46) sí asigna 300.451 a Qv7. La identificación del acompañante en Q es decisiva.
3. En D2, Pb4 #50 y Qb5 #22 tienen `60 – [200/300].736 – 209`. La versión con letras da `60a – 200.736 – 209d` y `60a – 300.736? – 209ak`. El [índice](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=67) recoge las dos formas. En Hv2 la parte pertinente presenta lagunas.

Los dos contrastes adicionales son candidatos para estudiar cómo Q representa la cabeza frente a H y P. Están en otros pasajes de la misma familia de copias. En ambos, Q lleva 300 y la otra tabla 200. En la propia entrada de la lista Qr5 #51 conserva 200. **No hay una regla global de cambio de cabeza en Q.** En los dos pasajes externos se discute el signo que acompaña a 300. Ninguno presenta una sustitución limpia y confirmada entre 200 y 301.

[H](https://kohaumotu.org/rongorongo_org/translit/h.html) · [P](https://kohaumotu.org/rongorongo_org/translit/p.html) · [Q](https://kohaumotu.org/rongorongo_org/translit/q.html) · [Versión usada con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)

**Reproducir desde la raíz** con `node baston/anclaAP.js I.csv tablets.json --verificar`. El cotejo de las letras y los índices impresos es manual. Las transcripciones son mediciones de los mismos testimonios.
