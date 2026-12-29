# B414 · El sexto 013 y el 076 adicional ante 021

29 de diciembre de 2026 · Auditoría adicional al [plan](plan.md) · [Código](baston.js) · [Direcciones y recuentos](baston.json)

La [tabla de 555 segmentos de rochal](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/staff_triads.csv) aporta una manera distinta de cortar el mismo testimonio. La confrontamos con [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv), contando todos sus campos desde uno por línea, incluidas las barras. Las etiquetas de la tabla conservan el primer número de cada grupo. La grafía V se recupera del [impreso, B335](../baston/variantes13.md).

| Segmento | Serie de primeros componentes | Campo de I.csv | Grafía impresa |
|---:|---|---|---|
| 93 | 090 013 073 | I3 #30 | V13 |
| 156 | 090 013 291 755 755 | I5 #7 | V13 |
| 188 | 090 013 | I5 #115 | V13 |
| 211 | 090 013 070 | I6 #65 | V13 |
| 487 | 090 013 755 | I13 #48 | 13 |
| 518 | 696 013 504 / 070 026 | I13 #136 | 13? |

**Los cinco seguros siguen a 090.076.** El segmento 188 por sí solo cabe en cinco lugares. Al exigir que los otros cuatro no se cuenten dos veces queda I5 #115, donde sigue 076. La barra inclinada del segmento 518 marca el cambio de renglón entre I13 e I14, no una barra grabada. La duda de 013? está en la fuente y es independiente del salto de línea. El tramo no permite declarar segura una segunda construcción con 696.076. B335 ya distinguía esas grafías. Lo nuevo es la correspondencia con los segmentos y los denominadores externos.

## Qué se puede comparar en las 313 ternas

| Primer componente | Inicio | Centro | Final | Centros tras 090 |
|---|---:|---:|---:|---:|
| 013 | 0 | 3 | 0 | 3 de 3 |
| 027 | 4 | 3 | 8 | 0 de 3 |
| 110 | 0 | 0 | 0 | Sin casos |
| 200 | 4 | 5 | 6 | 0 de 5 |
| 021 | 5 | 0 | 3 | Sin casos |
| 090 | 34 | 2 | 22 | 0 de 2 |

En este recorte, 013 se distingue por su asociación con la apertura 090. Los tres centros 027 vienen después de 522, 076 y 451. Los cinco centros 200 siguen a 076, 069, 379, 001 y 430. Cambia también el contexto, de modo que esto no muestra un intercambio de significado en un marco constante. La columna de 110 no mide su presencia dentro de compuestos. Esta segmentación, las [338 ternas amplias y 218 estrictas de B162](../baston/puestosNoventa.md) y las variantes del impreso representan selecciones diferentes. No se suman.

## Un desacuerdo concreto junto a 200 y 021

En I.csv se ordenan las catorce líneas, se retiran los paréntesis con su contenido para extraer el primer número y se omiten cabezas 000. Hay 96 marcas aisladas, contando 999h y 999t, y una forma compuesta 999.440.076 en I5 #39. Esta última explica que se pueda contar 97 usando el prefijo en vez de la forma aislada. Véase también [B70](../baston/conciliarBarras.md) sobre las diferencias con el impreso.

Al usar solo las 96 aisladas, **94 de los 95 intervalos** concuerdan íntegramente en los primeros números con [staff_stretches.csv](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/staff_stretches.csv). Once intervalos atraviesan renglones, diez de ellos coinciden. La única diferencia está en el 87.

- I11 #3–7 presenta `326 276 200.076 021t 506`.
- El tramo 87 presenta `326 276 200 076 021 506`.

Al retirar ese único 076 adicional de la secuencia de primeros componentes coincide el tramo completo. Conservar 076 como parte del grupo o darle posición propia cambia el vecino inmediato de 021. Este caso tampoco identifica un título de 090. La comparación detecta una diferencia de segmentación y no decide por sí sola cómo se pronunciaba.

Verificación con `node cotejo/baston.js DATOS --verificar`. [Fuentes y comandos](README.md).
