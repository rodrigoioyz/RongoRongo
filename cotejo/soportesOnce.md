# B436 · Siete posiciones de compuesto admiten las dos formas en una misma pieza

29 de diciembre de 2026 · [Plan](planOnce.md) · [Programa](soportesOnce.js) · [Inventario de componentes y exclusiones](soportesOnce.json)

En las 13 tablillas de [la matriz de B423](parientes.md) y el [registro del Bastón](baston.md) hay 14 formas de compuesto que admiten 001 y 011 conservando los otros componentes y los signos de unión. **Siete se documentan con ambas opciones dentro de una misma pieza**. Las siete siguen presentes al retirar H, P y Q. Esto amplía los paralelos más allá de los textos copiados, aunque deja de exigir vecinos exteriores idénticos.

| Lugar que cambia | Piezas con ambas formas | Con 001 en todo el conjunto | Con 011 en todo el conjunto | Un lugar con 011 |
|---|---|---:|---:|---|
| X.006 | B | 18 | 1 | Bv5 #10 |
| X.010 | A, P, H | 14 | 14 | Aa5 #46 |
| X.069 | I | 4 | 1 | Ia12 #21 |
| X.003a | A | 3 | 1 | Ab3 #37 |
| 380.X | C | 50 | 1 | Ca1 #20 |
| 260.X | G, K | 12 | 2 | Gr7 #13 |
| X.076 | I | 11 | 3 | Ia04 #89 |

Los totales incluyen todas las piezas, también aquellas donde solo hay una forma. Los 13 casos con 011.010 en H y P corresponden a dos copias de una serie. Su frecuencia no representa 13 decisiones independientes. En el Bastón, de los once grupos de la familia 001.076, **diez son 001V.076**. Al exigir la forma sin sufijos en la posición que se compara quedan seis de los siete moldes locales. Desaparece X.069, cuyo único representante con 001 en I es 001V.069.

## Un grupo con los dos números

En la matriz, **Sb4 #51** tiene la secuencia 510.007 – **010.001.011** – 001 – 099 – 001 al final de la zona legible. Es el único grupo válido con los dos números. La coexistencia en una agrupación editorial no decide si hay dos signos, un trazo sobre otro o una repetición. También se repite 001 en un mismo grupo en Qr2 #29, Ra5 #26 y Sa4 #13. Falta cotejar la segmentación de S antes de usarlo como evidencia de composición.

En Aa5 #39 y Gr8 #38 aparece **200.200.011**. No hay un 200.200.001 exacto entre los grupos aceptados. Es un vínculo gráfico con 200. No demuestra que 011 exprese rango, nombre o parentesco.

## Qué mide el inventario

Se registran 724 componentes de la familia 001 y 107 de la familia 011. Dentro de compuestos hay 410 y 47, respectivamente. Se separan los sufijos de la posición variable, se conservan los de todos los demás signos y se distinguen punto, dos puntos y punto y coma. Se incluyen dos controles, uno que prohíbe sufijos en la posición variable y otro que elimina todas las letras. En este último los 14 moldes pasan a 13 por la fusión de variantes y los locales pasan a ocho. Se apartan 41 grupos con posibles objetivos por lecturas inciertas o grafía fuera de la regla. Los números son de componentes, no de palabras. La orientación de I sigue I.csv.

Los archivos de entrada se identifican por sus sumas en [base.js](base.js). Para reproducir, con los dos insumos en el directorio DATOS, ejecutar `node cotejo/soportesOnce.js DATOS --verificar`.
