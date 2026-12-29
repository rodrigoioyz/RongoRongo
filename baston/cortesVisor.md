# Una diferencia fija de un componente entre dos segmentaciones

**B322–B325 · 28 de diciembre de 2026** · [Control anunciado antes de las otras tablillas](planDesfase.md) · [Programa y mediciones del visor](cortesVisor.js) · [Cuentas por línea](cortesVisor.json)

## B322 · Qué se está comparando

El [visor digital](https://rongorongo.top/about) indica que extrae los dibujos SVG de Kohaumotu. No es una fotografía independiente. Se leyeron en orden todos sus campos numerados de los catorce renglones de I. Cada campo se convirtió en su número de componentes. Se tomaron solo las cifras de cada código, sin convertir V, h, t o ? en números. En la [matriz D2](../experimentos/Viento_lluvia.js) se conservaron los grupos y se ordenaron los componentes sin alterar su orden interno.

Por cada URL, el programa contiene la ruta después de https://rongorongo.top/line/, la sucesión de anchos en componentes y una huella de la secuencia del visor. Para reproducir esta última, sustituir con 0 las posiciones en que D2 no ofrece un número positivo y calcular SHA-256 de la lista de enteros decimales unidos por comas, sin espacios ni salto final. En los dos conjuntos coinciden las longitudes por línea y todos los números comparables. Las medidas de corte se obtuvieron de los campos publicados, independientemente de esa máscara. Las otras posiciones conservan su longitud y no se consideran confirmaciones de identidad de signo.

## B323 · El mecanismo

Poner un 1 al comienzo de cada grupo y un 0 en el resto de los componentes. El 1 inicial de cada línea se excluye. Comparar la marca en la posición i de D2 con la posición i + d del visor. Se busca en un margen común a los siete valores de d. La tabla cuenta discrepancias de corte.

| Datos | −3 | −2 | −1 | 0 | +1 | +2 | +3 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Bastón, 14 líneas | 867 | 1 057 | 1 093 | 1 285 | **0** | 1 288 | 1 091 |
| Control, 11 líneas externas | 196 | 232 | 164 | 286 | **0** | 284 | 166 |

**Todos los límites interiores comparables están desplazados exactamente un componente.** Para d = +1 se puede ampliar el margen a todos los índices salvo el inicial y el último de D2. No se parte de un supuesto de desplazamiento circular. En los bordes puede haber distinta cantidad de grupos. En [I, línea 7 del visor](https://rongorongo.top/line/I/r/7) hay 114 y en D2 hay 115.

| Conjunto | Componentes | Códigos comparables | Cortes coincidentes a +1 | Ausencias de corte coincidentes | Discordancias |
|---|---:|---:|---:|---:|---:|
| Bastón | 2 472 | 2 183 | 1 688 | 756 | 0 |
| Otras ocho piezas | 624 | 591 | 436 | 166 | 0 |

## B324 · Resultado en las once líneas reservadas

Se recuperaron las once líneas previstas, incluidas [Ea1](https://rongorongo.top/line/E/r/1) y [Qa1](https://rongorongo.top/line/Q/r/1) bajo la ruta r. En [Br5](https://rongorongo.top/line/B/a/5) y [Er4](https://rongorongo.top/line/E/a/4) el 013 permanece solo por coincidencia de los anchos contiguos. En [Ev6](https://rongorongo.top/line/E/b/6) queda unido a 065 en el visor. En el [impreso de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) está entre dos 400.65. La misma regla de desplazamiento explica tanto los casos que a primera vista parecen iguales como el diferente. Es una comprobación sobre la representación de datos. Las fuentes comparten antecedentes.

## B325 · Consecuencia para los dos problemas de lectura

| Lugar de I.csv | [Barthel, transcripción](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81) | D2 | Visor |
|---|---|---|---|
| I3 #29–31 | 90.76 – V13 – 73.6 | 90.76 – 13 – 73.6 | [090 – 076.013 – 073 – 006.999](https://rongorongo.top/line/I/r/9) |
| I5 #23–24 | 21:90.76 – 87 | 90.21.76 – 87 | [090 – 021.076.087](https://rongorongo.top/line/I/r/7) |
| I13 #47–49 | 90.76 – 13 – 755 | 90.76 – 13 – 755 | [090 – 076.013 – 755](https://rongorongo.top/line/I/r/13) |

**Corrección del alcance de B286.** Las uniones del visor 021.076.087 en I4–I6 y 076.013 en los cinco casos seguros son consecuencias predecibles del mismo desplazamiento. No deben contarse como evidencia paleográfica de que el círculo pertenece a 087, ni de que 013 se ligue a 076. La existencia del código 021 se distingue de su colocación. [B326–B327](puntosI6.md) resuelven la duda impresa de I6. Las diferencias entre inventarios sobre 224 siguen abiertas. [B286](README.md#b286--revisión-de-i6-y-el-único-par-que-supera-los-dos-filtros) se conserva como registro anterior.

En estos lugares el reparto de 076 en D2 concuerda con el impreso. El orden 90.21 de D2 y el apilamiento 21:90 de Barthel siguen siendo diferencias reales de transcripción. El resultado no localiza en qué programa ni en qué etapa se produjo el desfase, no atribuye responsabilidades y no resuelve las ligaduras físicas. Solo se han comprobado estas 25 líneas.