# B798 · ¿Se puede cambiar 65 por 6 sin cambiar nada más?

31 de diciembre de 2026 · [Registro](guia69.md) · [Programa](sustituir65.cjs) · [Resumen](sustituir65.tsv) · [Compuestos](mascaras65.tsv) · [Contextos repetidos](apoyo65.tsv) · [Cambios](cambios65.tsv) · [Centros entre dos 001](entreUnos.tsv)

**Las 69 comparaciones de las tres bases se hacen entre piezas distintas.** Al conservar todo el grupo excepto el componente 65 o 6, ninguna de esas parejas comparte siquiera un vecino completo en el mismo lado. La ausencia de un par comparable dentro de la misma tablilla impide saber cuánto explica el estilo de cada pieza.

## Qué se mantuvo fijo

En RRC se oculta un componente literal 65 o 6 por turno, sin variar los demás componentes, su orden ni su número. Los números de RRC no se convierten en los de Barthel. Es otra pregunta que la de [B796](fronteras65.md), donde se mantenía el mismo componente y cambiaba la agrupación, y la de [B791](alternancias64.md), que estudiaba 006 frente a 064 en T.

| Grupo de RRC | Con 65 | Con 6 | Cruces posibles | Dentro de una pieza |
|---|---:|---:|---:|---:|
| 600 seguido del componente | 11 | 6 | 66 | 0 |
| Componente seguido de 600 | 1 | 1 | 1 | 0 |
| 230 seguido del componente | 1 | 2 | 2 | 0 |
| 027 seguido del componente | 0 | 6 | 0 | 0 |

Los 11 casos de 600.65 proceden de A, B, C, E, N y R. Los seis de 600.6 son de H, P, Q y S. Los 66 cruces reutilizan esos 17 grupos. No son 66 testimonios independientes. La [ausencia de 27.65](cotejo65.md) deja a 027 fuera del contraste, aunque sí haya mano. No hay otros esquemas mixtos de compuesto con esos tres números literales.

## ¿Se encuentran sustituciones en otras figuras?

Catorce tipos de compuesto admiten ambos componentes en alguna parte de RRC. De 242 comparaciones solo 11 son dentro de una pieza y 217 tienen los cuatro vecinos utilizables. Ninguna conserva el grupo exterior de ambos lados. Para evaluar el alcance del cero interesa otra cuenta.

1. Sin exigir la alternancia hay 66 contextos repetidos en compuestos. Un contexto exige el mismo grupo anterior, el mismo esquema con un hueco y el mismo grupo siguiente. En ocho contextos solo se observa 65 y en 58 solo 6.
2. Apenas **ocho de los 66** pertenecen a un esquema que admita ambas etiquetas en el corpus. Los ocho son versiones de H, P o Q. En tres de esos ocho se observa la otra etiqueta con el mismo esquema en otra posición de alguna pieza implicada. La tabla de contextos permite revisar los ocho. Una repetición sin oportunidad de cambio aporta muy poco a la cuestión.
3. En las tres bases solo uno de los cinco contextos repetidos corresponde a un tipo con ambas formas en RRC. Es el de H y P entre 50.711 y 1.6 ya identificado en [B785](ave711.md). Ni H ni P ofrece un 600.65 exacto.

## La única coincidencia bilateral entre formas sueltas

En RRC, [Rr1-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rr1-012.png) · [Rr1-013](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rr1-013.png) · [Rr1-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rr1-014.png) y [Ev3-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-014.png) · [Ev3-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-015.png) · [Ev3-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-016.png) presentan respectivamente 1 · 65 · 1 y 1 · 6 · 1. El primero tiene un lazo largo con extremo bifurcado. El segundo tiene dedos abiertos y un codo. En los extremos se pierde la coincidencia al pedir un grupo más por lado. El entorno 1 · X · 1 admite **20 grupos centrales diferentes en 31 lugares**. En T, además, Rb1 tiene 43:1? a la izquierda y Ev3 tiene 1? a la derecha. No se trata de dos copias seguras del mismo pasaje.

## Qué pasa con las letras

Admitiendo sufijos alfabéticos solo en el componente buscado, la ventana entre dos 1 también admite [Kv5-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv5-003.png) con 6b. En los compuestos no surge un par con los dos vecinos idénticos. Sí aparece una primera comparación en la misma tablilla para 230. Son [Bb3-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-036.png) y [Ba5-024](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba5-024.png). **El brazo de 230.6u termina abajo**. No se debe clasificar como brazo levantado por haber eliminado la letra. Los demás componentes también merecen un cotejo entre ediciones.

Ejecutar `node brechas/sustituir65.cjs cotejo --verificar`. Se excluyen los valores ausentes y componentes literales 0, 128, 999 y ?. Los cruces cuentan posiciones del hueco. Las ventanas repetidas requieren grupos distintos. Una coincidencia que atraviesa H/P/Q o G/K se trata como interna a su familia. Los resultados no asignan niveles de confianza semántica.
