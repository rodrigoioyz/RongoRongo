# B828 · Cuatro 003 a los dos lados de las aves de Bv12

31 de diciembre de 2026 · [Programa](avesMaro.cjs) · [Anclas en 83 líneas](avesMaro.tsv) · [Posiciones](ladosMaro.tsv) · [Desplazamientos](desfaseMaro.tsv) · [Todos los códigos orales coincidentes](vocabularioMaro.tsv) · [Primer par de la línea](figurasMaro.md)

**Sin el brazo 062, los cuatro 003 de este tramo coinciden con los cuatro segmentos que contienen *maro*.** En los otros doce lugares examinados alrededor de las dos aves no aparece esa palabra. El artículo *te* también está en los cuatro segmentos, pero se repite fuera de ellos. De todos los códigos orales, solo 76 distingue aquí los cuatro lugares y excluye los vecinos.

## Cómo se fija el centro sin 003 ni maro

Se busca un ave 400 o 600, un componente no nulo, una posición libre y el mismo par de componentes. En la voz se buscan dos segmentos con *manu* separados por tres posiciones de índice y seguidos por segmentos idénticos. No se exige que el segmento intermedio se pueda traducir. D1 y D2 se conservan por separado. Se orienta Ev en sentido inverso por grupos según [B227](../baston/sentidoKeiti.md).

En Bv12, T da 400.032 – ? – 400.032 en los grupos 32–34. RRC dibuja [Bb12-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-034.png), [Bb12-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-035.png) y [Bb12-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-036.png), con 600.32 – 83 – 600.32. En el [recitado, B XXII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13), W45 y W48 contienen *manu*, W46 y W49 repiten *mau i te poporo*. Se cuenta hacia la izquierda desde el primer 400 y hacia la derecha desde el último 032. No se asigna valor a la interrogación ni se reconstruye lo que hubiera allí.

- En Aa3 y Ab2 se da la repetición gráfica sin la repetición oral requerida.
- En Ev6 también hay un par completo, ya localizado en [B411](../cotejo/ev6.md). Ni el 003 ni *maro* caen en sus márgenes inspeccionables. Por tanto, Bv12 es el único lugar informativo para 003 con este criterio.

## Resultado de contar hacia fuera

Un componente por segmento, sin cambiar el paso, desde cada extremo. Los números de componente son posiciones en D1/D2 en esta línea, no números de signo. La columna del cuerpo da el análisis de T.

| Margen | Componente 003 | Cuerpo anterior | Segmento de voz con *maro* | Dibujo RRC |
|---|---:|---|---:|---|
| Cuarto antes | 42 | 011 | W41 | [Bb12-030](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-030.png) |
| Segundo antes | 44 | 044f | W43 | [Bb12-031](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-031.png) y [Bb12-032](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-032.png) |
| Segundo después | 52 | 002 | W51 | [Bb12-037](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-037.png) |
| Cuarto después | 54 | 445y | W53 | [Bb12-038](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-038.png) |

D2 separa 044 y 003 donde D1 los une. Las posiciones por componente se conservan. Con cuatro lugares a cada lado hay cuatro coincidencias y cuatro vecinos sin *maro*. Con ocho lugares por lado son cuatro coincidencias y doce vecinos sin *maro*. Desplazar la voz un segmento en cualquiera de los dos sentidos deja **0 de 4**. Dos posiciones dejan 2 de 4, tres posiciones dejan 0 de 4. Se publican también los radios de 3 a 8.

El índice oral 3 de las matrices significa *te* y no tiene relación numérica con el signo gráfico 003. Con radio cuatro, *te* también aparece en dos de los cuatro vecinos sin el signo. El predicado *hahaú* de W30 y W32 no se repite en estos cuatro segmentos. Esto separa la asociación con *maro* de la acción particular de atar y de la presencia del brazo.

## Límites de la lectura

Con [B827](figurasMaro.md) quedan localizadas las seis menciones de *maro* en los seis 003 de Bv12 mediante dos referencias locales. El **primer par** usa un desfase de +1 entre índice de componente e índice oral y los **otros cuatro** usan −1. Aplicar el mismo desplazamiento a la línea completa no da las seis correspondencias. La unidad de evidencia es un pasaje de un recitador, no seis textos independientes. Los controles se diseñaron tras examinar Bv12. La asociación puede provenir de que Metoro nombrara un rasgo visible en la madera.

Reproducir con `node brechas/avesMaro.cjs cotejo --verificar`.
