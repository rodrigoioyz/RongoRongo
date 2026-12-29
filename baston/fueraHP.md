# La prueba estricta no encuentra la lista fuera de H/P/Q

**B63 · 27 de diciembre de 2026** · [Predicción](limitesHP.md) · [Programa](fueraHP.js) · [Inventario de contactos](fueraHP.json)

Se excluyeron A/B/C/E y H/P/Q. Ninguna otra familia reúne dos terminaciones previstas. **Ninguna de las 26 continuaciones legibles de 048 en D1 ni de las 30 de D2 comienza con 017, 019, 021 o 102.** No se suman las ediciones. Esto acota el alcance de la construcción de H/P. No descarta la lectura de una palabra.

| Base | D1 entre grupos | D1 interno | D2 entre grupos | D2 interno |
|---|---:|---:|---:|---:|
| 047 | 0/10 | 0/4 | 0/10 | 0/4 |
| 048 | 0/17 | 0/9 | 0/18 | 0/12 |
| 049 | 0/13 | 0/11 | 0/11 | 1/13 |

El numerador cuenta las terminaciones previstas. La búsqueda adicional de 102 no aporta ninguna. La única excepción de los controles es 049.021 en D2 Ia10 g42. Entre 532 y 451.076, D1 Ia02 g44 presenta el mismo grupo en orden 021.049. No se sustituyó 049 por 048 ni se cambiaron los límites para ajustar la predicción.

## Control de 011 seguido de 010

D1 no contiene casos externos. D2 presenta solo Ua2 g1, seguido de 600.000, excluido por tener un componente dudoso. La posición de este fragmento en la matriz exige cautela. [Barthel, p. 80, B.3623](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90) y [la presentación de U en Kohaumotu](https://kohaumotu.org/Rongorongo/U/U_svg_fi.html) describen cuatro líneas y no transcriben un 011.010 al inicio de U2. D2 tiene varias líneas rotuladas Ua y Ub, incluidas filas vacías. No se fuerza la identificación por el nombre. No hay una continuación externa legible para comprobar la introducción.

## Observación posterior al control

En la misma página del libro aparece un caso que **no cumple** el criterio, en la tablilla V de Honolulu, B.3622. El texto impreso repite 048.010 tres veces antes de 102f. D2 Va1 g4–7 conserva esos componentes sin el sufijo. El contacto inmediato es 010 → 102 y por eso no figura como 048 → 102. Es una pista nueva para examinar la construcción compuesta y la función del elemento repetido. Se mantendrá separada del resultado anterior.

Ejecutar `node baston/fueraHP.js --verificar` desde la raíz.