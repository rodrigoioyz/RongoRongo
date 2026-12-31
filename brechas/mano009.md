# B762 · Qué se invierte en la línea 13 del Bastón

31 de diciembre de 2026 · [Programa](mano009.cjs) · [Recuento](mano009.tsv) · [Casos](uniones009.tsv) · [Concordancia de dibujos](calcosMano009.tsv)

**Una punta invertida puede coexistir con la mano.** [Barthel, p. 270, A5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12) clasifica la postura del brazo de 406 con el tipo 6. [I. y K. Pozdniakov, p. 107](https://anthropologie.kunstkamera.ru/files/pdf/eng003/eng3_pozdniakovs.pdf#page=19) identifican en 406 una variante de esa mano. En [Ia13-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia13-002.png) se distinguen tanto ese brazo como la prolongación con punta hacia abajo. Bajo este análisis desaparece la necesidad de suponer que el escriba sustituyó una mano por una punta al invertirla.

La mano forma parte del dibujo de 406. No se añade un 006 al archivo ni se modifica el número de signos. La distinción importa porque RRC descompone la misma figura como 600.381.9.u. El siguiente dibujo [Ia13-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia13-003.png) también se cataloga de dos maneras, 064.700.071.076 frente a 71.700.71.76. Por eso el diagnóstico de la mano se apoya en el brazo del primer dibujo y no en el 064 del siguiente. En [Ia1-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-010.png) hay 066, una base distinta de 006 y de 406.

## El control en la propia línea

Mucho más adelante, en I 13:52, el catalogador distinguió **dos manos invertidas en el propio grupo del pez**. Compárense [Ia13-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia13-052.png) (006x.700.006x) y [Bb12-028](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-028.png) (Bv12:27, 6x.700). La diferencia entre las manos terminadas en dedos y la punta que se añade al personaje es visible en los calcos. La posición a un lado del pez y la inversión, por sí solas, no identifican el componente.

| Componente en T | Campos distintos | Con 700 en el mismo campo | Con 700 en un campo contiguo legible |
|---|---:|---:|---:|
| 006, sufijo con x | 13 | 2 | 0 |
| 006, sin x | 279 | 8 | 18 |
| 009, sufijo con x | 4 | 0 | 2 |
| 009, sin x | 177 | 4 | 3 |

En I hay cinco componentes 006x en cuatro campos, frente a dos 009x en dos campos. La única unión interna invertida con 700 en I es la doble mano. Los dos contactos de 009x ocurren entre campos. [B758](apendiceH11.md) documenta el orden opuesto. En ambos casos de I el apéndice cae a la derecha de su propio cuerpo y apunta abajo, tanto si 700 precede al conjunto como si lo sigue. La punta no funciona como una flecha que señale el lado del pez en estos dibujos.

La [pareja de la lista](cierre009.md) repite un cuerpo y cambia el remate de una entrada a la siguiente. En I 13, mano y punta se representan en una misma figura según la clasificación del brazo. Es una diferencia comprobable de composición. Se desconoce si el brazo interno tiene el mismo valor lingüístico que la mano añadida en la lista.

## Reproducción y límites

Ejecutar `node brechas/mano009.cjs cotejo --verificar` con [las entradas de T](censoH11.md). La unidad es el campo por base y presencia de x en el sufijo, incluidos xy y tx. Se mantienen por separado los contactos internos y externos. Se excluyen vecinos dudosos y los cortes de línea o de barra no se atraviesan. El detalle conserva todo caso con x, con contacto interno o con vecino 700. «?» indica un campo excluido, «|» un límite. Son decisiones de segmentación de la transcripción, no mediciones de distancia en la madera. Las imágenes enlazadas son dibujos de RRC.
