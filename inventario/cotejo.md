# Cuántos códigos admiten comparación

**R223 y R224 · 24 de diciembre de 2026**

[Prueba entre piezas](transferencia.md) · [Programa](transferencia.py) · [Resultados](transferencia.json)

Se replicó el inventario recibido y se corrigió el recuento de posiciones comparables. **151 de 610 códigos en D1 y 176 de 616 en D2** tienen al menos un centro coincidente o una sustitución que cumple la regla del programa. Un código cubierto puede aparecer siempre igual. Solo las sustituciones proponen candidatos a variante.

## R223

### Una coincidencia de longitud uno

La primera coincidencia entre G y K es un hueco `0`. La rutina de coincidencias retiraba dos componentes por lado mediante `A[i1+2:i2-2]`. Para el intervalo inicial [0, 1) eso produce `A[2:-1]`. Python interpreta el extremo negativo desde el final de G. Así entraban 690 y 675 posiciones legibles ajenas a esa coincidencia. La condición correcta para que quede un centro es `i2-i1 >= 2*margen+1`.

| Medida | D1 recibido | D1 corregido | D2 recibido | D2 corregido |
|---|---:|---:|---:|---:|
| Centros iguales sumados por comparación | 1.071 | 381 | 1.192 | 517 |
| Códigos cubiertos, incluida sustitución | 218 | 151 | 238 | 176 |
| Parejas distintas de sustitución | 48 | 48 | 69 | 69 |
| Lugares de sustitución según la regla de distancia | 54 | 54 | 88 | 88 |

La réplica con el recorte original coincide campo por campo con el JSON recibido. Al modificar solo esa condición cambiaron exclusivamente las dos primeras filas. Se reconstruyeron las dos funciones importadas de `lecturas_davletshin.py` para extraer las matrices y calcular el coseno ponderado. La igualdad de los resultados acredita la reproducción de esta ejecución, sin garantizar la identidad del módulo ausente.

El algoritmo compara H–P, H–Q, P–Q y G–K por componentes concatenados por pieza con `SequenceMatcher` sin descarte de elementos frecuentes. Para un reemplazo de uno por uno exige dos componentes idénticos a cada lado y excluye 0 y 999 en la ventana. Colapsa dos casos de una misma pareja si distan a lo sumo 15 componentes en un testigo común. Para contar centros iguales excluye huecos en el centro y permite huecos laterales, como la fuente. Los totales de centros son por comparación y pueden repetir material de los tres testigos. El algoritmo puede cruzar saltos de línea y dejar fuera otros alineamientos posibles.

### Qué cuenta el inventario

Se conserva P por H/P/Q y G por G/K. Se usa el valor absoluto de cada componente de las matrices y se omiten 0 y 999. Las dos ediciones comparten fuentes.

| Unidad | D1 | D2 |
|---|---:|---:|
| Códigos distintos | 610 | 616 |
| Una aparición | 182 | 181 |
| Códigos que cubren el 90 % | 180 | 181 |
| Apariciones | 10.816 | 11.167 |
| Tipos tras las fusiones propuestas | 603 | 599 |
| Tipos al dividir cada 200–699 en centena y terminación | 357 | 355 |
| Apariciones al dividir | 13.992 | 14.470 |

Las fusiones y la partición son escenarios separados. Al partir las figuras, D1 conserva 253 códigos fuera del intervalo y añade 5 centenas y 99 terminaciones. D2 conserva 251 y añade las mismas cantidades. Cada aparición de figura aporta ahora dos unidades. **357 y 355 describen una recodificación**. El cálculo no determina el tamaño del repertorio original ni permite elegir entre sílabas y palabras.

La regla de fusión admite una pareja repetida o una con p ≤ 0,05 en el ensayo original. En 33 y 44 parejas evaluables, los cuatro resultados nominales comunes son 048–049, 254–256, 280–290 y 430–431. Ninguna pareja supera Holm al 5 % por edición. Los mínimos publicados en el archivo recibido son 0,0094 y 0,0133, frente a primeros cortes de 0,05/33 y 0,05/44. El p global original compara la media con simulaciones de variables uniformes independientes. Varias parejas comparten códigos y el tratamiento de empates no garantiza uniformidad. [R227](transferencia.md#r227) usa una permutación común sobre un subconjunto definido por las figuras.

## R224

### Qué cambia entre testigos

| Descomposición de parejas distintas en 200–699 | D1 | D2 |
|---|---:|---:|
| Misma centena, cambia solo la unidad | 11 | 12 |
| Misma centena, cambia solo la decena | 4 | 4 |
| Misma centena, cambian las dos cifras finales | 2 | 3 |
| Cambia la centena, se conservan ambas cifras finales | 4 | 8 |
| Cambian la centena y al menos una cifra final | 6 | 11 |
| Total | 27 | 38 |

El recuento 21/27 y 27/38 reúne las cuatro primeras filas. Solo la cuarta prueba directamente la conservación de la terminación al cambiar de serie. **Ninguna sustitución entre 2xx y 6xx** cumple la regla en estas matrices.

El [catálogo del CEIPP](https://www.kohaumotu.org/rongorongo_org/corpus/codes.html) distingue cabeza, postura de brazos y piernas, y mano para las figuras 200–399. En las [láminas 3 y 4 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_Formentafeln.pdf#page=3), 254 y 256 comparten la postura de la fila 25 y difieren en la mano. La comparación que cambia la cabeza manteniendo las últimas dos cifras es 254–354 o 256–356. En 400–699 la regla anatómica no puede darse por universal. Las láminas 5 y 7 permiten cotejar las formas 430/630 y 431/631. Estas láminas son tipos de catálogo, no fotografías de cada inscripción.

### Dónde se mantiene la terminación

Se da el número de grupo en la línea de cada matriz, contando desde 1, incluidos los huecos. El JSON incluye todos los lugares retenidos, con el código de cada extremo.

| Pareja | Ejemplo en D1 | Ejemplo en D2 |
|---|---|---|
| 307–607 | Pr3 g11 · Hr3 g18 | Pa3 g11 · Ha3 g18 |
| 400–600 | Pr4 g14 · Qr4 g7 y Kr3 g10 · Gr2 g22 | Pa4 g10 · Qa4 g7 y Ka3 g10 · Ga2 g22, más dos lugares |
| 430–630 | Hr3 g43 · Qr3 g31 | Ha3 g43 · Qa3 g31 |
| 431–631 | Pr2 g22 · Hr2 g30 | Pa2 g21 · Ha2 g28 |
| 200–300 | — | Hb4 g25 · Qb7 g17 y Pb4 g50 · Qb5 g22 |
| 205–505 | — | Pb11 g27 · Hb10 g16 |
| 220–320 | — | Ha11 g26 · Qb2 g29 |
| 243–343 | — | Qa7 g19 · Ha7 g37 |

### Control exacto de las parejas entre series

Para cada combinación de dos centenas distintas, se fijan los códigos del primer lado y se permutan todos los extremos del segundo. Se conserva la frecuencia de uso de cada código en ese bloque. Se permiten parejas repetidas en el sorteo. La distribución exacta se obtiene combinando los histogramas de los bloques. Se cuenta cuántas parejas comparten las dos cifras finales, una vez por pareja original.

| Edición | Observado | Esperanza | Permutaciones con tantos aciertos o más | p unilateral |
|---|---:|---:|---:|---:|
| D1 | 4 de 10 | 1,80 | 24 / 720 | 0,03333 |
| D2 | 8 de 19 | 3,63 | 23.040 / 10.368.000 | 0,00222 |

En D1 la variación del recuento procede enteramente de 4xx–6xx. El par 307–607 está solo en su bloque y siempre acierta. D2 añade variación de 2xx–3xx. Son pruebas exploratorias sobre los mismos textos y sujetas a la clasificación gráfica de Barthel. Hay regularidad entre variantes en lugares paralelos. La generalización a los vecinos de otras piezas se mide por separado en [R225–R227](transferencia.md).

## Procedencia

- Matrices de [Viento_lluvia.js](../experimentos/Viento_lluvia.js) en la revisión 6b5cb79. SHA-256 con finales LF `2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d`.
- Programa recibido `inventario_signos.py`, SHA-256 `1c85a89631dc59d61bd2639ad40e30a1cacfe496a46f076a1b4632c1806120d8`.
- Resultado recibido `resultados_inventario.json`, SHA-256 `8a10bc9f2c28a3a13ccb6e83cb889328684cc014b158df5237a372ad70d04427`.
- [Programa independiente](transferencia.py) para recuentos corregidos, coordenadas y nuevos contrastes. [Bibliografía](../docs/BIBLIOGRAFIA.md) para los antecedentes.
