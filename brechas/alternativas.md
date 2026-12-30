# B717 · El lugar del empalme entre Q y P

[B703](../signo028/bordes.md) guardaba el intervalo más corto y el número de opciones. [B704](../signo028/empalme.md) contó los componentes entre dos figuras identificadas. Aquí se comprueba cuánto depende la inferencia de elegir los límites y el coste de cambiar un signo.

**La versión de Qr8 es más larga en ambos cortes. El excedente medido depende del extremo derecho.** Las dos alternativas comienzan tras 400.007 en Q y 400c.007 en P. Ninguna identifica por sí sola una unidad de lengua.

| Primeros signos del borde derecho de Q | Borde derecho de P | Interior Q | Interior P | Q menos P |
|---|---|---:|---:|---:|
| 034d 670 | 034 064.670 | 17 | 6 | 11 |
| 670.010 074 | 670 200.074 | 18 | 8 | 10 |

Al mover el corte, entra 034 en Q y entran 034 y 064 en P. El 007 inicial de 400.007 es distinto del **segundo 007** de [B704](../signo028/empalme.md). Si se fija ese segundo 007 y se termina ante 034, se siguen contando once componentes en Q y cero en P. Si se termina ante 670, son doce y dos. Esto no decide si un escriba añadió material, otro lo omitió o ambos siguieron versiones distintas.

## ¿Qué coincidencias se conservan sin imponerlas al algoritmo?

Análisis exploratorio. Se elige la región común desde después de 400.007 hasta antes del 074 posterior a 670. La región se escogió con conocimiento de los extremos. Dentro de ella se alinean los números sin obligar a hacer coincidir ningún par concreto. Cada componente insertado o eliminado cuesta uno. Se ensayan seis combinaciones de coste de sustitución y recargo por empezar una serie de inserciones o eliminaciones del mismo lado. Se cuentan por programación dinámica todos los caminos de coste mínimo.

| Sustituir | Recargo | Caminos óptimos | Con segundo 007 | Con 034 | Con 670 |
|---:|---:|---:|---:|---:|---:|
| 1 | 0 | 67 | 67 | 1 | 67 |
| 1 | 1 | 3 | 3 | 0 | 3 |
| 1,5 | 0 | 1 | 1 | 1 | 1 |
| 1,5 | 1 | 4 | 4 | 1 | 4 |
| 2 | 0 | 81 | 81 | 81 | 81 |
| 2 | 1 | 1 | 1 | 1 | 1 |

Los recuentos coinciden en T, D1 y D2, ediciones relacionadas. En P antes del segundo 007, T y D1 dan 001.064 y D2 registra 001.010. La diferencia no altera esos recuentos. **007 y 670 son más estables en esta región que 034.** Los caminos son soluciones matemáticas. Su proporción no representa una probabilidad histórica ni indica pérdida de madera. Estas pruebas no hacen de 073f la traducción de 300.074fy.

## Control de exhaustividad

Se usan las nueve máscaras ya registradas en [B703](../signo028/ocultos.tsv) y se coteja el número de parejas de extremos en las 72 condiciones, conservando también las alternativas que antes quedaban fuera del resumen. Entre 843 combinaciones, incluidas las solapadas, se exige ahora que ningún testigo cambie de línea entre bordes y que los interiores estén libres de marcas 0, 128 y 999. Sólo quedan las dos opciones de Qr8/Pr8 en cada edición. Ambas requieren flexibilidad en el borde. H no permite decidir la longitud.

[Programa](alternativas.cjs) · [Todos los bordes de Qr8](alternativas.tsv) · [72 balances](balances.tsv) · [Alineaciones](alineaciones.tsv)

Ejecutar `node brechas/alternativas.cjs DATOS --verificar` con las [entradas de B710](../signo028/metodo.md). Para las 843 alternativas, ejecutar con `--detalle` y sin `--verificar` en una copia de trabajo. Esta opción imprime un objeto JSON por línea y regenera los mismos TSV.
