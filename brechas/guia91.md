# B1081–B1092 · ¿Cuándo falta una tira en las series de rongorongo?

1 de enero de 2027 · [Serie anterior](guia90.md) · [Pregunta original](tiraExterna84.md) · [Protocolo previo al recuento](https://github.com/rodrigoioyz/RongoRongo/commit/34eb55f672d175a09cb27f6ad106340bf43ff600)

**La repetición por sí sola no explica la diferencia entre Santiago y San Petersburgo.** En nueve de once posiciones comparables todos los ejemplares conservan 003. En una cambia su lugar sin cambiar la cantidad local. Solo junto a 670 queda una tira de diferencia. Las once comparaciones pertenecen a una misma familia textual. La muestra permite descartar una regla obligatoria de omitir la cuarta tira. La posibilidad de una abreviación ocasional sigue abierta.

El recuento excluye A, B, C y E y las lecturas de Metoro. Se comparan inscripciones en 22 soportes. H es la Gran Santiago, P la Gran San Petersburgo y Q la Pequeña San Petersburgo. Los puntos separan componentes de un mismo grupo en la transcripción RRC. El espacio separa grupos. Una serie de marcas no identifica por sí misma una enumeración lingüística.

## B1082–B1084 · Cambiar una sola posición

![En H falta la tira que Q lleva junto a 670. En otro tramo hay dos tiras repartidas de modo diferente alrededor de 095.](tiras91.svg)

### Cuánto cambia al ampliar el pasaje

Al retroceder un grupo respecto al ejemplo inicial, se ven **tres finales consecutivos en H y cuatro en Q**. También cambia el orden de 381 y 008 en el primer grupo añadido. La comparación exacta más corta empieza en 600.

| Línea RRC | Cuatro grupos previos a 099 y 007 | Evaluación |
|---|---|---|
| Hr3-047 a 050 | `381.008.003  600.003  381.010.003  670` | Tres terminaciones. La línea termina después de 007. |
| Qr3-035 a 038 | `008.381.003  600.003  381.010.003  670.003` | Cuatro terminaciones. Sigue 600.010 después de 007. |
| Pr3-038 a 041 | `008.381.003  600.006.003  381  381.670.004.003` | El último grupo tiene confianza 1 en RRC y figura como 480a.4.3a en T. P no resuelve la disyuntiva. |

El [paralelo publicado por Sproat](https://richardsproat.com/ror/matches/Hr03_Qr02.html) también permite localizar la diferencia. H y Q llevan **nueve** grupos consecutivos terminados en 003 en Hr3-029 a 037 y Qr3-017 a 025. En ambos, el cuarto es 027.003. Si una cuarta marca estuviera prohibida, esos dos tramos serían imposibles. Véanse [las series completas](listas91.tsv) y [el cotejo anterior](series85.md).

El otro contraste del recuento se da junto a 256. En H y Q la transcripción registra una tira antes de 095 y otra después. En P ambas están después. Las tres piezas tienen seis tiras en el mismo tramo de 17 componentes, como mostraba [B1026](balance85.md). Este caso impide contar automáticamente cada hueco como una supresión.

### Qué se contó

De los 8.117 grupos RRC de las piezas incluidas, el programa conserva tramos continuos y legibles. Para reconocer una posición común, busca los mismos seis componentes anteriores y dos posteriores en al menos dos objetos. En el centro admite la misma marca X o un espacio vacío. Mantiene las otras marcas y permite que se unan de manera distinta. Esta es la diferencia respecto a [B1021](series85.md), que comparaba grupos, y [B1024](intervalos85.md), que retiraba todos los 003.

Se exigen al menos tres códigos distintos en los ocho vecinos y alguna aparición central de X. Se descartan posiciones pegadas a otro X y ubicaciones múltiples del mismo marco y marca en una pieza. Una Y distinta en el centro queda fuera. Cada combinación de vecinos y marca cuenta una vez. Se clasifica como serie si hay dos X anteriores separados entre sí y del centro por uno a tres componentes diferentes de X en cada intervalo.

| Catálogo y muestra | Diferencias en series | De ellas, prueba específica de 003 | Diferencias en el resto |
|---|---:|---:|---:|
| RRC literal | 6/52 | 2/11 | 33/449 |
| RRC sin Hr3, Pr3 y Qr3 | 4/40 | 0/3 | 31/405 |
| RRC sin H, P ni Q | Sin casos | Sin casos | 0/16 |
| RRC sin distinguir variantes de letra | 6/52 | 2/12 | 32/467 |
| T | 1/18 | 1/7 | 1/95 |
| D1 | 1/18 | 1/7 | 1/95 |
| D2 | 1/19 | 1/8 | 4/124 |

Cada fracción indica cuántas posiciones difieren sobre el total evaluable de la columna. En RRC, 46 de 52 coinciden. La diferencia entre 6/52 y 33/449 no mide una probabilidad de abreviar. Se comparan signos distintos, varias ventanas se solapan y hay pasajes emparentados. Sin H/P/Q, T y D1 conservan cinco series y D2 seis, todas concordantes y de otros signos. Ninguna ofrece otra comparación de 003.

Al variar los márgenes en RRC se obtienen 3/21 con cuatro componentes antes y dos después, 4/52 con ocho y dos, y 4/43 con seis y tres. El orden inverso da 1/37 y examina repeticiones posteriores. El contraste 670 desaparece con ocho anteriores por el orden de 381 y 008, y con tres posteriores por el final de Hr3. Una ventana que se queda sin datos no cuenta como acuerdo.

[Recuento y sensibilidad](recuento91.tsv) · [501 comparaciones de RRC](principal91.tsv) · [Series en las cinco capas](series91.tsv) · [Todas las diferencias del protocolo](cambios91.tsv)

### Las otras cuatro diferencias en serie

| Componente | Con el componente en esa posición | Sin él en esa posición | Límite del cotejo |
|---|---|---|---|
| 006 | Pr9-010 | Hr9-039/040 y Qr9-035/036 | RRC lo coloca al inicio. En T cambian las bases próximas a 755 y hay duda en Q. |
| 022 | Hv10-037 | Pv11-050/051 | La transcripción de Pv11 en T contiene varias identificaciones dudosas. |
| 002b | Hv5-014 | Pv7-006/007 | En T cambian las dos formas anteriores y la figura siguiente. |
| 060 | Pr4-046 | Interior de Qr4-042 | El centro se conserva en las cinco capas al comparar sus componentes. La identificación del vecino izquierdo de Q es incierta en T. |

Solo el contraste de 670 permanece como discrepancia en serie con la prueba automática de seis más dos en T, D1 y D2. Son transcripciones de piezas compartidas y no observaciones independientes.

## B1085–B1086 · Cinco, cuatro y tres componentes en la misma posición

La discrepancia de 060 motivó una búsqueda exploratoria. Se pidieron dos grupos completos idénticos a cada lado de uno a cuatro grupos centrales en tres piezas distintas. De 252 comparaciones RRC, 12 poseen longitudes consecutivas al contar los componentes. **Solo una permite encontrar el centro breve dentro del intermedio, y el intermedio dentro del largo, sin alterar el orden.** El filtro se formuló al observar este ejemplo. Su rareza bajo el filtro es descriptiva.

![Calcos Hr5, Pr4 y Qr4 con dos alineaciones compatibles entre H y Q](lamina91.svg)

Los cuatro grupos externos según RRC son `060.055 420.069` por la izquierda y `004.006a 200.200.200.052` por la derecha. La clasificación de 004.006a tiene confianza 1 en los tres. Las comparaciones publicadas [H/P](https://richardsproat.com/ror/matches/Hr05_Pr04.html) y [P/Q](https://richardsproat.com/ror/matches/Pr04_Qr04.html) documentan la variación del centro y las reservas sobre el entorno. Los recortes siguientes son del catálogo RRC. Los espacios entre recortes no miden distancias en la madera.

| H · Hr5-003 a 005 | P · Pr4-044 a 047 | Q · Qr4-042 | Bastón · Ia3-103 |
|---|---|---|---|
| ![Hr5-003](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr5-003.png) ![Hr5-004](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr5-004.png) ![Hr5-005](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr5-005.png) | ![Pr4-044](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-044.png) ![Pr4-045](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-045.png) ![Pr4-046](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-046.png) ![Pr4-047](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-047.png) | ![Qr4-042](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr4-042.png) | ![Ia3-103](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia3-103.png) |
| `060 001.069 060.069` | `060 001 060 069` | `060.001.069` | `060.069` |

- **H con P.** Solo queda sin pareja el primer 069 de H. El 001 fija la posición del primer 060.
- **P con Q.** Solo queda sin pareja el segundo 060 de P.
- **H con Q.** El 069 de Q puede corresponder al primero de H, dejando libre el grupo entero 060.069, o al segundo, dejando libres partes de dos grupos de H. La comparación a través de P da la segunda alineación. Si se prioriza mantener enteros los grupos de H, se obtiene la primera.

Las dos soluciones requieren dos componentes sin pareja. Un conteo de ese costo no permite preferir una. El orden de tamaños tampoco indica el orden de copia, y el número de grupos no desciende de manera regular. H tiene tres grupos, P cuatro y Q uno.

El mismo centro aparece en las cinco capas por ubicación. El filtro automático encuentra un caso entre 272 comparaciones de RRC numérico y uno entre 37 de D2. En T y D1 no encuentra ninguno entre 31 por capa. El 588 dudoso de Q vecino al centro impide la coincidencia estricta. Con un solo grupo por lado aparecen tres tríos entre 1.136 comparaciones RRC. Dos comparten el mismo marco corto `700 … 007` y alternan H o P junto a R y N. Ese marco no conserva los dos vecinos de cada lado.

[Recuento de tríos](anidados91.tsv) · [Casos de longitud consecutiva](trios91.tsv) · [Todas las alineaciones del ejemplo](encajes91.tsv)

## B1087–B1089 · Controles fuera del pasaje

**El Bastón de Santiago permite comprobar que 060 y 069 pueden ir unidos.** El par contiguo se observa tres veces en RRC, T, D1 y D2 por separado. En H y en el Bastón comparte un grupo. En P se distribuye en dos. El Bastón es el único caso fuera de H/P/Q en la muestra. El lugar se identifica como Ia3-103 en RRC, Ia09#102 en T e Ia3#101 en D2. Compárese con [Barthel, línea I9](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=113). Esto permite tratar 060.069 como una unidad gráfica posible. El Bastón no reproduce los cuatro grupos vecinos ni demuestra que H y Q difieran por una palabra entera.

**El par 099–007 no resuelve la diferencia de 670.** Como dos grupos sucesivos aparece cuatro veces en las líneas utilizables de RRC. Las tres primeras son H, P y Q. En Xb1-004 a 005 lo precede 004. La búsqueda por componentes tampoco recupera otro 670 seguido de 099–007 con o sin tira en las piezas incluidas. No hay base suficiente para asignar al par la función de cierre.

**Échancrée y Gran Washington aportan controles distintos.**

- La [revisión de Échancrée con modelo 3D, Lastilla y colaboradores, § 4.1.2, figura 17](https://doi.org/10.1093/llc/fqab045) muestra cuatro tiras sucesivas en Db2.3–6. La última base se identifica con reserva como 667 o 670 y la pareja siguiente es 093f.093f. La misma zona es Db5-003 a 006 en RRC, cuya última forma es 461.670.003, confianza 2. Hay una cuarta tira en otra pieza, pero cambia el entorno.
- En Gran Washington, Sv7-007 a 012 en RRC, hay cuatro terminaciones y luego `141 003`. T registra cinco terminaciones en Sa6, con `145.003` al final. Ambas versiones presentan cinco marcas y continúa 102. La agrupación cambia el largo de la serie que se mediría por terminaciones.

[Inventario de secuencias](secuencias91.tsv) · [Ubicaciones y contexto](lugares91.tsv) · [Vecinos de 099–007](cierres91.tsv) · [Series de tres o más terminaciones](listas91.tsv)

## B1091 · El elemento común de los tres controles de 003

Al retirar las tres líneas de partida, las tres comparaciones RRC que quedan para 003 terminan justo antes de la tira en **200 y 006**, una vez con la variante 006u. Dos pasajes están en la primera línea y el tercero en el reverso. No representan tres bases distintas.

| Posiciones con 003 | Últimos componentes anteriores | Piezas |
|---|---|---|
| Hr1-027, Pr1-027, Qr1-020 | `003 730 381 003 200 006` | H, P, Q |
| Pr1-018, Qr1-013 | `256 003 060 003 200 006` | P, Q |
| Hv7-024, Pv8-060 | `003 059 002b 003 200 006u` | H, P |

En un control posterior se retiró la exigencia de vecinos idénticos, manteniendo fuera las tres líneas iniciales. Se buscó 003 inmediatamente antes de 200 seguido de 006 o 006u. Se verificó si las seis posiciones hasta 006 inclusive contenían dos marcas previas con la separación del protocolo. Se contó el componente siguiente, incluso cuando pertenecía a otro grupo.

- En las **ocho apariciones** con dos marcas previas sigue otra tira. Seis tienen 006 y dos 006u. Son los siete lugares de la tabla y Hr1-019, donde cambian los componentes anteriores a 060. Se cuentan aquí posiciones físicas transcritas, varias del mismo pasaje, y no ocho comparaciones independientes.
- Con una sola marca previa en la ventana literal quedan Pr2-054 y Rv9-008. Sigue 260 y 711 respectivamente. Al ignorar letras aparecen tres lugares adicionales con 003u antes de 200. En los tres sigue 076.
- T, D1 y D2 codifican algunos de estos grupos como 306. El programa cuenta 306 por separado. En D2 hay dos posiciones de S donde una sola tira previa basta para encontrar 306.003. La pequeña distribución de RRC no autoriza una regla para todos los signos.

La predicción comprobable para otro texto es que una sucesión de tiras puede continuar tras 200 y 006 aunque cambien los vecinos. Hasta ahora, las ocho apariciones favorables pertenecen a H/P/Q. La búsqueda se diseñó después de ver la tabla anterior.

[Casos individuales](bases91.tsv) · [Totales por forma y transcripción](totalBases91.tsv)

## B1090 y B1092 · Fuentes, reproducción y conclusión

Las dos láminas permiten revisar [la marca de 670](tiras91.svg) y [las dos correspondencias de 069](lamina91.svg). Las imágenes proceden de los calcos de T. S. Barthel (1958) disponibles en Wikimedia Commons, [Hr](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png), [Pr](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) y [Qr](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png). Los dos programas contienen las coordenadas en píxeles y las sumas SHA-256 de los archivos originales. Las marcas de color quedan fuera de los trazos. Los códigos del catálogo y los calcos son interpretaciones de la superficie. No se ha examinado la madera original de H ni de Q.

Los tres archivos de entrada, sus versiones y la construcción de T, D1 y D2 se detallan en [fuentes de B1029](guia85.md#cómo-reproducir-la-serie). Con Node.js 24 desde la raíz y los archivos de entrada en `cotejo`, estos comandos recalculan 13 tablas y verifican el montaje de las dos láminas con sus recortes incluidos.

```sh
node brechas/unLugar91.cjs cotejo --verificar
node brechas/tres91.cjs cotejo --verificar
node brechas/controles91.cjs cotejo --verificar
node brechas/base91.cjs cotejo --verificar
node brechas/lamina91.cjs --verificar
node brechas/tiras91.cjs --verificar
```

Para volver a extraer los recortes se requiere `pngjs` 7 y una carpeta con los PNG originales de Commons, denominados `Barthel_Hr.png`, `Barthel_Pr.png` y `Barthel_Qr.png`. En las dos últimas órdenes se sustituye `--verificar` por la ruta de esa carpeta. [Código del recuento](unLugar91.cjs) · [Tríos](tres91.cjs) · [Controles](controles91.cjs) · [200 y 006](base91.cjs) · [Lámina de 003](tiras91.cjs) · [Lámina de 069](lamina91.cjs).

En [recuento91.tsv](recuento91.tsv), `l` y `r` son los márgenes, `inv=1` invierte la secuencia y `fuera` vale 0 para toda la muestra, 1 al retirar Hr3, Pr3 y Qr3 o sus equivalentes y 2 al retirar H/P/Q. En la tabla de series, `1+2` indica el número de componentes intermedios entre marcas sucesivas. Las letras de variante importan en RRC literal. Los números de confianza proceden del catálogo.

**Conclusión.** El contraste de 670 es real en los calcos y persiste al cambiar de transcripción. Se desconoce si en H se omitió una marca, si en Q se añadió o si intervinieron la conservación o la manera de copiar el trazo. Una fotografía de detalle o un modelo de superficie de Hr3-050 y Qr3-038 ayudaría a evaluar los trazos materiales. Un paralelo de otra familia con los mismos vecinos permitiría poner a prueba la explicación por repetición. Ninguno de estos resultados asigna un sonido o una palabra a 003.
