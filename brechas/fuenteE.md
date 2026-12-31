# B740 · La foto de archivo y las dos numeraciones de Tori 4

30 de diciembre de 2026 · [PDF de Solsvik, p. 92](https://evols.library.manoa.hawaii.edu/bitstreams/23805d30-cd30-48cb-8abf-9cc7f0bf6eaf/download#page=8) · [PDF de Horley y López Labbé, p. 25](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=3) · [Extracción](extraerE.py) · [Índice](../INDICE.md)

[B742 · Cotejo de las tres filas con Jaussen](contrasteE.md)

**El renglón 2 de Rjabchikov encaja en la cuarta fila física, girada media vuelta.** El comienzo de la serie que Solsvik compara con A y H se reconoce arriba. Mezclar sus numeraciones desplazaría el examen de las dos filas inferiores a las dos superiores.

## La mejor reproducción recuperada

En eVols, Universidad de Hawái, se obtuvieron los dos artículos completos. La [ficha de Solsvik](https://hdl.handle.net/10524/75879) ofrece la reproducción de E y la [ficha de Horley y López Labbé](https://hdl.handle.net/10524/75827) el cotejo de los cuadernos A y H con la lámina de Philippi. Los enlaces directos a los PDF están en el encabezado. La paginación interna de los visores empieza en 1.

El PDF de 2016 contiene un **JPEG de 934 × 1199, 264 767 bytes**, en grises. Es la figura 7 completa en la página 8 del PDF, objeto de imagen `/Im1`. El objeto `/Im0` es Tori 3 y `/Im2` contiene la abertura de la figura 8. El membrete, el número 4, los cinco renglones y el rótulo inferior son visibles en la foto de E. Es la reproducción editorial de la fotografía de la correspondencia Puelma–Heyerdahl, no el escaneo de la diapositiva de primera generación. **Esta copia sustituye para el cotejo a la de 292 × 378 de [B739](fotoTori4.md).** Los encuadres son algo distintos.

Con Python 3 y pypdf, tras guardar ambos PDF con los nombres indicados, ejecutar desde la raíz lo siguiente.

```sh
python brechas/extraerE.py Solsvik.pdf Horley.pdf SALIDA
```

El programa comprueba ambas versiones y guarda el flujo JPEG directamente, sin volver a comprimirlo ni corregir trazos. Su SHA-256 es `80d70017475ae7a4222377c9888926c94b41cf51832f90330024e432022bf0a9`. La lámina comparativa de 2015, de 1890 × 2687, está en la página 3 de su PDF. Se enlazan ambas publicaciones sin relicenciar sus fotografías.

## Qué se reconoce arriba

Horley y López Labbé (2015, pp. 23–26, fig. 1) publican tres series inferiores de 21 posiciones cada una. De arriba abajo son la lista de H, la lista de A y el texto en signos de A. Considérese el número de posición de esa figura, independiente de los catálogos de signos. Las coordenadas siguientes se refieren al JPEG de E, desde el borde izquierdo, con el título derecho. Los márgenes de cada señal son orientativos.

| Posiciones en la figura de 2015 | En E | Qué se puede contrastar |
|---|---|---|
| 1–3 | F1, x ≈ 74–194 | Anillo con salientes arriba, figura bifurcada y franja vertical con brazo lateral. Hay una figura anterior a la izquierda en E. |
| 4–8 | F1, x ≈ 195–490 | Alternan perfiles con brazos, elementos estrechos y trazos ondulantes. Los límites se tocan. Este tramo por sí solo es poco diagnóstico. |
| 9–11 | F1, x ≈ 496–681 | Eje con remate transversal y salientes, figura con ángulo alto y, después, asta con otra figura baja. |
| 12–15 | F1, x ≈ 681–870 | Motivo cruzado, lazo, otra figura y lazo cruzado final. En E se distingue además un contorno sinuoso antes del final. |
| 16–17 | Inicio izquierdo de F2, x ≈ 30–131 | La forma transversal sobre un pie y el grupo siguiente son compatibles con estas posiciones. La zona está desvaída. |
| 18–21 | F2, desde x ≈ 130 | La retícula y las ondas altas no permiten asignar toda la continuación en orden uno a uno. Se deja abierta. |

La sucesión apoya situar la comparación de Solsvik en las dos filas superiores, sobre todo F1. Se desconocen el sentido de transmisión y la extensión exacta del pasaje. Horley y López Labbé proponen como origen posible del inventario de A y H la última lámina del Bastón de Santiago de Philippi (1875). Distinguen esa serie de la lista de Jaussen que también figura en A. No atribuyen automáticamente la totalidad de E a Philippi.

## Dónde caen los dibujos publicados

Se conserva la convención F1–F5 de arriba abajo. R indica exclusivamente la numeración empleada por S. Rjabchikov. Para localizar sus dibujos se usaron la orientación y el orden de varios contornos consecutivos, sin recurrir a su traducción. Los intervalos x siempre se miden sobre el JPEG sin girar.

| Fila de la foto | Fuente y posición | Control gráfico | Resultado |
|---|---|---|---|
| F5, y ≈ 858–939 | [P. 45, fig. 1](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=45), antes del pasaje de las líneas 1–2 | A la izquierda, un ocho vertical, una forma estrecha cruzada, una figura inclinada, remate transversal y otro ocho junto a una banda. Hacia la derecha se ven dos formas alargadas, un perfil en gancho y una serie de figuras bifurcadas. | Compatible con el pasaje previo de R1, de izquierda a derecha. El comienzo está desvaído. |
| F4, y ≈ 773–852 | [P. 36, fig. 7](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=36), identificada por el autor como segunda línea. [P. 47, fig. 5](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=47), continuación expresa de la figura de la p. 45. | Girar 180°. Desde el extremo que era derecho aparece un ángulo abierto, una figura con pie, un grupo curvo y después la figura con dos puntos altos y el arco. Estos últimos rasgos se ven sin girar como dos puntos bajos y una U, x ≈ 610–735. | R2 corresponde a F4. Las dos publicaciones del mismo autor se solapan. Cuentan como una sola observación. |
| F3, y ≈ 684–764 | [P. 40, fig. 3](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf#page=40) | Sin girar, x ≈ 375–650. Dos formas alargadas, figura de dos lóbulos, perfil, raya a x ≈ 568, óvalo con salientes y perfil. La raya toca o casi toca el dibujo anterior. | R3 corresponde a F3. La foto no determina si la raya funciona como separador. |
| F2 y F1 | [*Polynesia Newsletter* 27, 2021, fig. 7](https://www.academia.edu/53709113/The_Voyage_of_King_Hotu_Matua_from_the_Marquesas_Islands_to_Mangareva_and_Afterwards_to_Easter_Island_A_School_Exercise_on_the_Tahua_Tablet), líneas 4–5 | Con el mismo orden ascendente corresponderían sucesivamente a F2 y F1. El texto recuperado las enumera juntas. | Inferencia de numeración. No se ha verificado el dibujo de 2021 ni el corte entre filas. |

La evidencia más específica para ordenar los renglones es la concordancia de la segunda línea de la p. 36 con el tramo girado de F4 y el enlace textual de las figuras de las pp. 45 y 47. No demuestra que el copista concibiera un texto continuo en ese orden. El rótulo de 2021 no basta para atribuir una traducción a las dos filas inferiores.

## Consecuencia para la investigación

Las tres filas que quedan por explicar en el sentido físico son **F3, F4 y F5**, equivalentes aproximadamente a **R3, R2 y R1** en el trabajo de 2019. No se deben sumar los números del pasaje R4–5 de 2021 como un segundo testimonio de F4 y F5. La atribución a Jaussen necesita un cotejo específico. El mero hecho de que exista otra fuente impresa plausible para F1 no resuelve la de F3–F5.
