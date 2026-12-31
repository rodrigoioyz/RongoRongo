# B893 · Los dedos abiertos fuera de la familia 004

31 de diciembre de 2026 · [Diseño](recambioPunta.md) · [Clasificación](rasgosPunta.tsv) · [Ventanas](casosDedos.tsv) · [Programa](transferenciaMano.cjs) · [Distribución por base](transferenciaMano.tsv) · [Permutaciones](barajaMano.tsv)

**Los dedos abiertos ayudan a localizar las menciones de *rima* fuera de la familia que motivó la prueba.** No bastan para seleccionar una lectura inequívoca. Cuando se comparan las mismas bases queda poca información independiente.

## Cómo se hizo

La serie b4 de [rasgosPunta.tsv](rasgosPunta.tsv) incluye los 64 grupos de dos componentes de las 83 líneas que terminan en la familia 006 sin comenzar por 004 o 045. Los 64 calcos se presentaron en una lámina con números de orden sin referencias ni recitado, ordenada por el hash SHA-256 de B893/ seguido de la referencia. Una sola inspección asistida por IA clasificó las terminaciones antes de obtener los resultados del conjunto de control. Era conocida la hipótesis y se habían visto partes del corpus. No hubo un segundo evaluador independiente. Los detalles de los bordes y la orientación admiten otras decisiones. La serie b3 que motivó la prueba se examinó por separado y con las clases a la vista. Las series b1 y b2 solo documentan calcos de contexto.

| Clase | Criterio visual | Ejemplo | *rima*, parejas sin reutilizar | Media por desplazamientos |
|---|---|---|---:|---:|
| D | Trazos abiertos dirigidos hacia arriba o al lado que sugieren varios dedos | [![Cr6-003](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr6-003.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr6-003.png) | 19/45 | 8,42 |
| B | Bifurcación o muesca sencilla | [![Av6-045](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av6-045.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av6-045.png) | 1/7 | 1,16 |
| V | Terminación vuelta hacia abajo | [![Ar1-077](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar1-077.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar1-077.png) | 1/5 | 0,87 |
| X | Forma cerrada, múltiple o poco clara | [![Ev4-017](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev4-017.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev4-017.png) | 2/7 | 1,25 |

El control emplea el margen de dos W, el orden y la referencia por giros de [B892](dedosPunta.md). Para D la fracción de combinaciones de giros que dan 19 o más es 0,00000874. Esta cifra describe concentración posicional bajo ese modelo. Las frases conservan su cadencia al girar la línea, pero se toman los comienzos como intercambiables. No se corrige por la selección anterior de preguntas ni se estima la probabilidad de desciframiento. Para *toga* hay dos parejas en 45 D frente a 1,73 esperadas y ninguna en las siete B. No se puede leer cualquier bifurcación como *toga*.

## Qué sobrevive al cambiar los controles

- Al excluir Ca6 se conservan 15/41 D frente a 5,30 por desplazamientos. Al excluir todas las bases 001 quedan 13/35 frente a 4,95.
- Si se excluye cualquier figura cuya ventana de dos W se solape con la de un grupo que contenga 004 o 045, hay 14/32 D frente a 6,67. Esta comprobación es posterior al primer resultado.
- Solo tres bases tienen tanto B como D, las familias 001, 062 y 065. En esas bases, siete de doce D están cerca de *rima* y ninguna de cinco B. La segunda prueba conserva el número de D y B dentro de cada base y permuta su reparto, con coincidencia por figura sin prohibir solapamientos. En **70 de 1.144** repartos (6,12 %) se llega al resultado observado. Las tres B de 001 vienen de Ab6. La comparación directa es menos concluyente que el primer control por posición.
- En 062 las dos terminaciones están catalogadas como 062.006. En Ev3 G13 [![Ev3-013](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-013.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-013.png) se ve la mano abierta y el centro W34 contiene *te rima*. En Br5 G21 [![Ba5-021](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba5-021.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba5-021.png) hay una bifurcación y la mención más próxima queda a cuatro W. Son dos ejemplos, sin equivalencia demostrada entre ambas frases.

En [POLLEX, LIMA.B](https://pollex.org.nz/entry/lima.b/), *rima* designa mano o brazo. No se ha forzado ese sentido en todos los W homógrafos. El reparto es compatible con una atención de Metoro a detalles visibles del extremo derecho. Esto explica parte de la variación entre 004.006 y 004a.006, pero no aísla una pronunciación del elemento izquierdo.
