# B802 · El cuarto 004 después de 074 y la clasificación del cuerpo

31 de diciembre de 2026 · [Registro](guia69.md) · [Programa](revision74.cjs) · [Resumen](revision74.tsv) · [Los 130 grupos](archivo74.tsv)

**La asociación del ave con 004 se conserva al cambiar de catálogo. La asociación de un único tipo humano con 050 depende de cómo se clasifique el cuerpo.** Hay además un posible cuarto caso de 004 en S que el recuento de T no incluía.

## Cambiar la unidad del recuento

[B800](ave74.md) y [B801](comparar74.md) partieron de números de Barthel y consultaron dibujos de lugares concretos. Aquí se hace el recorrido inverso. Se parte de cada entrada de RRC cuyo último componente literal sea 74. Se conserva la transliteración completa del vecino a la derecha con el número inmediatamente siguiente en la misma línea. De los 130 centros se apartan dos con vecino ausente y dos con el signo de interrogación como único dato del vecino. Los demás 126 tienen una etiqueta disponible, aunque puede ser incierta o descriptiva. Los 107 casos de T tenían otras condiciones de segmentación y admisión. No se suman los dos inventarios.

| Centro RRC | Vecinos disponibles | Sigue 4 aislado | Sigue 50 aislado |
|---|---:|---:|---:|
| 600.6.74 | 2 | 2 | 0 |
| 600.w.74 | 2 | 0 | 0 |
| 200.74 | 7 | 0 | 1 |
| 226.74 | 3 | 0 | 1 |
| 10.290.55.74 | 1 | 1 | 0 |
| 74.74 | 1 | 1 | 0 |
| Todos los tipos, incluidos los demás | 126 | 4 | 2 |

Los dos casos de 50 siguen en B y R. Si se usara 200.74 de B para predecir un 50 en toda su clase, se fallaría en seis de siete lugares. Con 226.74 de R se fallaría en dos de tres. La coincidencia entre B y R es más específica en el catálogo de Barthel, que distingue en N dos formas de los dedos agrupadas en RRC.

## La entrada de S

La secuencia [Sr1-009](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sr1-009.png), [Sr1-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sr1-010.png), [Sr1-011](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sr1-011.png) y [Sr1-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sr1-012.png) figura como 6.1.6, **74.74**, **4** y 1.h.6.74. Se ven dos arcos contiguos en el segundo dibujo y más de un trazo en el tercero. No se identifica el ave de A y R. La clasificación 74.74 tiene confianza 1 y el 4 carece de puntuación. Se mantiene como observación del catálogo sin asegurar los límites entre signos. No se fuerza una correspondencia uno a uno con Sb1.

Si se exige confianza de al menos 3 en el **centro**, quedan 80 entradas con vecino, tres 4 aislados en A, B, R y dos 50 en B y R. La condición deja fuera tanto los centros de confianza baja como los que carecen de puntuación. Los centros de A, R y los dos de Q tienen confianza 4. Al siguiente grupo no se le asigna una puntuación por defecto. No consta en los dos 4 de A y R ni en los dos 50 de B y R. El filtro no verifica esos vecinos ni autoriza a descartar S como error.

Ejecutar `node brechas/revision74.cjs cotejo --verificar`. Los códigos de cada inventario se conservan por separado. Los dibujos y la transcripción de una misma pieza no son observaciones independientes.
