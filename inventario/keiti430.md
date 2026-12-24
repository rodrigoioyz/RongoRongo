# Keiti y las dos repeticiones de hokohuki y kiore

**R234–R235 · 24 de diciembre de 2026** · [Plan archivado](https://github.com/rodrigoioyz/RongoRongo/blob/83bca5afa953059f591bbbdfefee97776b2a1b8b/inventario/planKeiti430.md) · [Programa](keiti430.js) · [Todas las posiciones](keiti430.json)

**Las siete repeticiones orales completas se localizan cerca de una misma familia gráfica en Keiti.** La predicción reservada para Er1, donde la figura final es distinta, falla dos veces. El resultado permite situar una fórmula del recitado. Sigue sin decidirse cuánto de ella estaba escrito ni qué palabra correspondería a cada signo.

## R234

### Una diferencia de transcripción que importa

[El contraste de R232](contrastes430.md#r232) situó 430 frente a 431 en dos marcos de Keiti. Wieczorek (2011, sección sobre la secuencia gamma, tabla 3) ya advirtió que la distinción de 431 en las entradas 4 y 5 podía deberse al criterio editorial, incluso a una errata. Se conservan los dos números de Barthel. En las reproducciones consultadas del recto, [toma sin realce](https://commons.wikimedia.org/wiki/File:Rongorongo_E-r_Keiti_raw.jpg) y [lámina de Chauvet](https://commons.wikimedia.org/wiki/File:Rongorongo_E-r_Keiti.jpg), no pude separar con suficiente seguridad el extremo inferior del signo de las marcas contiguas para decidir esas dos lecturas. La pieza se perdió en 1914.

En la transcripción del recitado se toma H por un segmento con *hokohuki* y K por uno con *kiore*. Aquí H es una abreviatura local y no designa la Gran Santiago. Se buscan cuatro segmentos consecutivos H K H K. Se admiten otras palabras dentro del segmento. La matriz reúne las grafías separadas de *hoko huki* en el índice oral 176. *Huki* solo no cuenta. Se conserva el término rapanui para no suponer una traducción de la fórmula.

La motivación vino de Er8. Se conocían también ejemplos de Er3, Er6 y Er7 antes de fijar el contraste. **La prueba de transferencia era Er1**. Se esperaba que 004.430 022.430 mantuviera el doble recitado observado con 004.430 022.380. En Er1, grupos 14–15 y 23–24 de D1, 13–14 y 22–23 de D2, no se cumple. Ninguno de los 39 segmentos de la línea contiene siquiera el índice 176 o 635. Desplazar el centro no resuelve el fallo.

### Dónde coinciden la escritura y el testimonio

| Línea | Primer grupo D1 / D2 | Dos grupos escritos | Segmentos de la voz | Distancia entre centros D1 / D2 |
|---|---|---|---|---|
| Er3 | 14 / 12 | 004.430 022.380 | 15–18 | 0,15 / 1,41 |
| Er3 | 32 / 30 | 004.430 022.380 | 36–39 | 0,08 / 0,51 |
| Er6 | 33 / 34 | 004.430 022.380 | 42–45 | 0,45 / 0,28 |
| Er7 | 35 / 34 | 004.431 022.380 | 35–38 | 1,56 / 2,36 |
| Er8 | 7 / 7 | 004.430 022.380 | 9–12 | 0,60 / 0,32 |
| Er8 | 15 / 14 | 004.430 022.380 | 19–22 | 0,14 / 0,65 |
| Er8 | 23 / 22 | 004.430 022.380 | 30–33 | 0,11 / 0,59 |

La tabla enumera todos los H K H K de las 83 líneas disponibles. La distancia se mide en segmentos orales. Por ejemplo, el primer par de Er8 en D1 está en los grupos 7 y 8 de 35. Con 47 segmentos, el centro esperado es 0,5 + 7 × 47 / 35 = 9,9. El de los segmentos 9–12 es 10,5. La distancia es 0,6.

La pregunta inversa evita exagerar el resultado. De los pares escritos, ¿cuántos permiten anticipar la fórmula dentro del margen de tres segmentos?

| Combinación | D1 | D2 |
|---|---:|---:|
| 004.430 022.380 | 6/9 | 6/8 |
| 004.431 022.380 | 1/2 | 1/2 |
| 004.430 022.430 | 0/2 | 0/2 |
| 004.670 022.380 | 0/1 | 0/1 |
| 004.670 022.430 | 0/1 | 0/1 |
| **Conjunto previsto** | **7/15** | **7/14** |

En Er5 g32, D2 deja indeterminado el segundo componente del grupo siguiente. De ahí la diferencia entre denominadores. En Er6 g15 la variante 431 queda sin correspondencia completa y en Er7 sí la tiene. En Er8 el cuarto par, con 670, carece de la repetición exacta. Los números 430, 431 y 670 no son automáticamente intercambiables.

### Control de posición

Se proyectaron los centros de los grupos según la longitud de cada línea, sin ajustar la alineación a las palabras. Se emparejaron por orden con la primera ventana oral admisible sin reutilizarla. Se desplazó después el recitado de cada renglón por todas las posiciones circulares posibles, sin aceptar una expresión que cruce el nuevo borde.

| Margen en segmentos | D1 | D2 | Aciertos esperados al desplazar, en cada edición |
|---|---:|---:|---:|
| 1 | 6 | 5 | 0,82 |
| 2 | 7 | 6 | 1,63 |
| 3, principal | 7 | 7 | 2,45 |
| 4 | 7 | 7 | 3,26 |

Hay 45 × 49 × 44 × 47 = 4.559.940 combinaciones de desplazamientos para los cuatro renglones que contienen la repetición. En D1, 7 × 12 × 6 × 13 = 6.552 alcanzan los siete aciertos (0,144 %). En D2 son 9 × 12 × 6 × 13 = 8.424 (0,185 %). Se puede multiplicar porque alcanzar siete exige conservar todas las coincidencias de cada línea. El programa comprueba que ningún giro aumente el número de ventanas por un efecto de borde.

Estas proporciones describen la precisión de la alineación **una vez escogida la fórmula al explorar los datos**. No corrigen por las expresiones que se podrían haber elegido. No son probabilidades de que la interpretación sea falsa ni confirman una lectura fonética. D1 y D2 comparten el mismo testimonio.

## R235

### ¿Qué se sostiene fuera de Keiti?

Ninguna de las otras 66 líneas de A, B y C contiene los dos grupos completos en las combinaciones fijadas. Por eso se probó por separado una consecuencia más débil, encontrar *kiore* cerca de una figura aislada. Se proyectó el centro de cada grupo que la contiene, con tolerancia de tres segmentos. Un segmento puede apoyar varios grupos en este control.

| Código | D1 | D2 | Esperado por desplazamientos D1 / D2 |
|---|---:|---:|---:|
| 430 | 0/35 | 0/37 | 1,51 / 1,51 |
| 431 | 0/5 | 0/5 | 0 / 0 |
| 630 | 0/12 | 0/13 | 0 / 0 |
| 631 | 1/17 | 1/18 | 0,35 / 0,35 |

La única cercanía ocurre en [Cb2](../mamari/lecturaCb.md#cb2), entre el grupo 14 y el segmento 19. Doce de 34 giros son igual de buenos. Para 431 y 630 ni siquiera hay oportunidades de encontrar la palabra en esos renglones. Las cifras desaconsejan traducir las cuatro figuras de modo uniforme.

### La alternativa lunar

En el recitado de Keiti, *marama* queda cerca de 2/15 y 2/14 pares, con 3,00 cercanías esperadas en cada edición. Cerca de los grupos con 040 o 041 aparece en 21/25 frente a 9,15 esperadas en ambas. Es un control descriptivo de la posición, con ventanas superpuestas y vocabulario ya examinado. La propuesta calendárica de Wieczorek no depende de que Metoro haya vocalizado literalmente ese término.

**Decisión.** Mantener una asociación local entre la expresión oral repetida y los dos grupos completos. Para distinguir una descripción de las figuras de una lectura lingüística haría falta un testimonio que prediga palabras nuevas fuera de esta serie. El contraste más informativo pendiente es identificar en una fuente independiente la diferencia entre la segunda figura con 380 y la segunda con 430, sin presuponer que el número 431 sea fiable.

## Fuentes y reproducción

* Wieczorek, R. M. (2011). [Astronomical content in rongorongo tablet Keiti](https://doi.org/10.4000/jso.6272). *Journal de la Société des Océanistes, 132*, 5–16. En particular, la tabla 3 y el comentario sobre gamma 4 y 5.
* Barthel, T. S. (1958). [Transcripción del recitado de Keiti](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28). Véase también [Er3 en la edición digital](https://www.kohaumotu.org/rongorongo_org/metoro/er03.html).
* Matrices de [R045](../experimentos/Viento_lluvia.js) y [vocabulario de R035](../experimentos/Diccionario_HPQ.js). Los índices 176, 635 y 77 corresponden a palabras, no a glifos.

Ejecutar `node inventario/keiti430.js --verificar`. Se comparan las listas de posiciones, los cuatro márgenes, las rotaciones y los resultados por pieza con el archivo depositado. Los grupos se cuentan desde uno. Para evitar el doble conteo, la comparación entre ediciones se hace en columnas separadas.
