# B757 · En qué lugar se alternan 406 y 624

31 de diciembre de 2026 · [Programa](paralelosH11.cjs) · [Todas las ventanas recuperadas](paralelosH11.tsv) · [Entornos comunes](entornosH11.tsv) · [Correspondencias visuales](dibujosHPQH11.tsv)

**En un pasaje paralelo, P lleva 406s en la posición que ocupan dos 624 en H y Q. No aparece un segundo contexto con los mismos vecinos inmediatos compartido por las dos bases.** En esta comparación H es la Grande de Santiago, distinta del cuaderno de H11.

## Prueba sin exigir el signo del centro

[B704](../signo028/empalme.md) estudió la diferencia de extensión del pasaje. Aquí se deja libre la posición anterior al primer 001 y se buscan también los otros lugares donde las dos bases tienen los mismos componentes a ambos lados. Es una comprobación exploratoria sobre material ya conocido. En las 244 líneas de T se recuperan los siguientes tres casos de `007 X 001 Y 001 Z 007`. Cada variable admite cualquier componente legible, y los puntos de unión entre componentes no son obligatorios.

| Referencia en T | Dibujo de X | Secuencia recuperada con X en negrita |
|---|---|---|
| Pr8:19 | [Pr8-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr8-018.png) | 007 **406s** 001.010 001.064 007 |
| Hr9:3 | [Hr9-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr9-004.png) | 007 **624** 001.010 001.010 007 |
| Qr8:30 | [Qr8-030](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr8-030.png) | 007 **624** 001.074x 001.074x 007 |

Al comparar **todos** los pares de bases 406 y 624 con ambos vecinos legibles, solo se comparte `007 X 001`. Los dos emparejamientos salen de la misma posición de P. Ni un solo 406 de I entra en ellos. Las dos versiones numéricas D1 y D2 conservan el contraste central. D2 también hace coincidir Z de P con el de H, a diferencia de T y D1.

En [la transcripción de trabajo](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), los tres centros tienen dos números diferentes. En los dibujos, P presenta un pequeño contorno interior en la cabeza, y el brazo y el remate inferior varían. Los tres reciben la misma etiqueta amplia `600.381` en [el otro registro](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/corpus_transliterations.json). Puede tratarse de diferencias en el dibujo o en cómo cada editor separa las formas. La comparación permite hablar de una misma **posición**, sin concluir que 406 y 624 expresen la misma palabra. Son versiones de un solo pasaje.

## El otro 406 de P

La segunda búsqueda admite `600 Y X Y`, con Y igual a 365 o 360. El marco recoge la simetría que se ve en el [impreso de Barthel, p. 64](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=74). Aquí se conserva el problema de lectura en Q.

| Lugar | Lectura y alcance |
|---|---|
| Pr10:17 · [Pr10-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr10-018.png) | T da 600a 365 **406a** 365. Barthel imprime 365y 406 365y. |
| Qv1:12 · [Qv1-013](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv1-013.png) | El impreso tiene V360 606s V360. En T los tres campos son dudosos, 360? 602s? 360?. D2 acepta 360 602 360. El test estricto de T y D1 excluye el tramo. |
| Ab7:50, componente 2 | T da 600V 360.**718** 360c. La misma simetría se puede formar dentro de un grupo y con otro signo. No se presupone un texto paralelo de A. |

No hay un segundo intercambio confirmado con 624. Tampoco basta alejarse hasta encontrar un pez. En Pr10 hay 700f antes de 600a y 365, sin la secuencia de H11 y sin testimonio que asigne a sus figuras los dos papeles humanos. Los centros de los dos pasajes de P carecen del 009x de I 13.

## Reproducción

Desde la raíz con las entradas de [B755](censoH11.md), ejecutar `node brechas/paralelosH11.cjs cotejo --verificar`. Se recorren por separado T, D1 y D2 sin mezclar líneas, saltar huecos ni contar las tres capas como testimonios independientes. El TSV de dibujos conserva los números propios de cada recurso. En particular, el dibujo de Pr10 corresponde al archivo 018, entre dos campos rotulados 10.260. Tomar por defecto el archivo 017 seleccionaría el vecino.
