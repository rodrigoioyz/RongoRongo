# Recuperamos los 499 límites y las tres excepciones

**B99 · 27 de diciembre de 2026** · [Protocolo B98](planCortas.md) · [Programa](fronteras513.js) · [Inventario completo](fronteras513.json)

El informe anterior se puede reconstruir en sus principales cifras con una regla común a las catorce líneas de [I.csv de J. Gregorio de Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Tomar un campo con un código de tres dígitos antes de un 076 como comienzo posible, conservando incluso dudas y suplementos. Las posiciones siempre son las de los campos del CSV desde uno, incluidas las marcas. No se interpreta esa definición amplia como una lectura del texto.

Se obtienen **513** comienzos y, al reservar el último de cada renglón, **499** fronteras internas. Se cuentan los grupos escritos hasta el próximo comienzo sin contar las marcas. Una marca presente justo antes del siguiente comienzo se asigna al final de la entrada anterior. En cuatro intervalos más largos se registra una barra interior. No se la desplaza al límite. De las 97 marcas en el CSV, 89 quedan en las fronteras así definidas.

## Dos maneras de reconstruir todas las cifras

| Longitud de la entrada anterior | Total | Con barra, incluso unida | Barra en campo propio | Barra común con Barthel |
|---|---:|---:|---:|---:|
| 1 | 20 | 2 | 2 | 2 |
| 2 | 50 | 1 | 1 | 1 |
| 3 | 338 | 71 | 70 | 70 |
| 4 o más | 91 | 15 | 15 | 15 |
| Todas | 499 | 89 | 88 | 88 |

Las dos últimas columnas dan los mismos totales por longitud, pero comparten 87 lugares. Si solo se acepta una marca en su propio campo se pierde I5, 39, donde 999.440.076 empieza por una barra. Si se exige que conste también en el impreso, se pierde I10, 114, donde Barthel tiene 001 justo antes de 280.076. No hay manera de identificar por las cifras cuál de estos dos criterios, u otro, se aplicó originalmente.

**Ninguna de las dos selecciones equivale a tomar los 88 finales del TXT de B72.** Al aplicar a cada fuente el mismo criterio adicional coinciden 82 de 88 posiciones. Las seis exclusivas del cálculo sobre el CSV son I10, 98, I9, 14 y 80, I7, 116, I5, 29 e I3, 28. Las seis exclusivas del TXT son I9, 3, I8, 3 e I6, 29, 40, 74 y 97. La diferencia importa porque una de las tres excepciones siguientes se perdería al usar el TXT.

## Las tres entradas cortas con marca

| Campos de I.csv | Antes de la marca | Marca | Sigue | Observación |
|---|---|---|---|---|
| I5, 58–61 | 406.076? – 071.078 | 999 | 604.076 | Única de dos grupos. La figura de arranque tiene una duda de transcripción. |
| I10, 97–99 | 090.076:000!.076 | 999h | 029y.076 | Un solo campo con laguna y dos 076. No figura entre los finales marcados del TXT. |
| I13, 35–37 | 020.010.076 | 999 | 007.076 | Un solo campo legible. |

Las tres marcas tienen pareja en [B70](conciliarBarras.md). Esto establece concordancia editorial. El control de la geometría del trazo en el modelo es otra cuestión. La referencia del informe anterior a la marca de I5 es inequívoca. No se sabe por el solo texto qué cuatro entradas cortas sin marca se examinaron en 3D.

## Sectores pendientes

Los 67 finales cortos sin marca se distribuyen en el JSON por línea, bajo `brevesSin`. El número es el inicio de la entrada, no la posición de un supuesto surco. I3–I6 aportan 21, compatible con cuatro revisados y 17 pendientes. I8 aporta diez, con comienzos en los campos 8, 9, 67, 68, 76, 81, 83, 100, 102 y 120. La concordancia permite definir una muestra auditable aunque no se pueda identificar cada captura previa.

Ejecutar `node baston/fronteras513.js I.csv --verificar`. Se verifica la huella del archivo y se reutilizan los identificadores de [B72](concordarEntradas.md). Los datos de apertura y cierre de cada entrada se conservan, incluidos los finales de línea que quedaron fuera de la prueba.