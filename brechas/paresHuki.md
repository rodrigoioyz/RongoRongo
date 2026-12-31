# B815 · ¿Se repite la descripción cuando se repite 004?

31 de diciembre de 2026 · [Punto de partida](anclaKokore.md) · [Programa](paresHuki.cjs) · [Recuento](paresHuki.tsv) · [Todas las posiciones](repeticionHuki.tsv) · [Correspondencias](coincidenHuki.tsv)

## Comparación fuera de Ab7

La doble mención de *hokohuki* de Tahua motivó esta búsqueda. Se excluye toda la línea Ab7. En A, B, C y E con la segmentación M22 corregida se busca X–Y–X, donde ambos extremos tienen un solo número idéntico sin distinguir sufijos e Y es un grupo legible. Se admiten las repeticiones contiguas si también satisfacen esta condición. En la voz se busca el término 176 en los segmentos j y j+2. Se exige coincidencia exacta con la proyección proporcional del primer extremo y se muestra por separado el resultado admitiendo un segmento de error a cada lado. El segundo extremo conserva la distancia dos. Cada ventana cuenta una sola vez por criterio.

| Lectura | Ventanas con 004 | Exactas | Con margen incluido | Otros extremos en las mismas líneas, con margen |
| --- | ---: | ---: | ---: | ---: |
| D1 | 7 | 2 | 3 | 1/25 |
| D2 | 9 | 3 | 4 | 1/26 |

Las coincidencias se concentran en **tres líneas de Mamari**. La única coincidencia de los controles en esas mismas líneas comienza en Cb8#14, se superpone a Cb8#13 y exige el margen. En el conjunto de las tablillas también hay pares de voz próximos a 022 en B y 035 en E. Ninguna edición ofrece 050–Y–050 elegible. Esta prueba no permite comparar la tasa de 004 con la de 050.

| Inicio D1 | Grupos | Segmentos con 176 | Entre las dos menciones | Desvío inicial |
| --- | --- | --- | --- | ---: |
| Ca4#10 | 004–760–004 | 12 y 14 | *te moko* | +1 |
| Cb7#7 | 004–608–004 | 8 y 10 | *rere te manu* | 0 |
| Cb8#13 | 004–002–004 | 13 y 15 | *te inoino* | 0 |

D2 incorpora Cb7#9, con 004–760–004 y segmentos 10 y 12, al [separar 760.4](cortes760.md). Comparte un extremo con Cb7#7 y no aporta otra línea. Fuera de C se obtienen 0/3 en D1 y 0/4 en D2. En D1 son negativos Aa1#47, dos ventanas solapadas en Ab5 y **Cb11#3, que repite 004–002–004**. Este último caso permite comprobar el alineamiento usando el término intermedio, sin buscar 176.

## Alcance

Estudio exploratorio. Se habían visto candidatos al elegir el margen. Las dos ediciones comparten la recitación, las ventanas se solapan y los controles tienen frecuencias distintas. Las cifras describen localizaciones, sin estimación de significación ni equivalencia entre glifo y palabra. La asociación de la figura 004 con la descripción de un instrumento aguzado ya está documentada por [Valério, cap. 10, nota 16](https://doi.org/10.1093/oso/9780198908746.003.0011). Aquí se especifican la distribución y los fallos de una regla de repetición.

[Transcripción de la recitación, Barthel, 1958](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf). Reproducir desde la raíz con `node brechas/paresHuki.cjs cotejo --verificar`.
