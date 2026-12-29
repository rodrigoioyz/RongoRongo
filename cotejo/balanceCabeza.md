# B618 · Qué distingue a 099 y qué cambia alrededor de 007

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

**La coincidencia más informativa es la continuidad de una secuencia entera.** En Mamari varían el número de ave y el lado de 003. Siguen exactamente los mismos cinco grupos. En las versiones de H, P y Q también cambia el grupo previo y se conserva el par 099 y 007. La evidencia apoya que 099 ocupa un lugar estable en estos pasajes. No identifica qué palabra expresa ni qué atributo lo diferencia de 522.

## Qué anticipa la presencia de 099

| Mamari | Grupo anterior | Cinco grupos siguientes |
|---|---|---|
| Cb8 | 671.003 | **099 – 004 – 002 – 004 – 002** |
| Cb11 | 003.670 | **099 – 004 – 002 – 004 – 002** |

![Pasajes de Mamari alineados en 099](espacio/colaCuatro.png)

[Fuentes y búsqueda de los pares 004 y 002](colaCuatro.md). No se equiparan 670 y 671 en toda la escritura. Solo hay un 671 unido a 003 en esta comparación. En Cb12 se conserva 099 después de 670.003 pero cambia la continuación.

La familia de [H, P y Q](lamina003.md) permite separar las dos condiciones. Antes de la figura, H tiene 670 sin 003, P tiene 480a.004.003a sin 670 ni 671, y Q tiene 670.003a. Los tres conservan la familia 099 seguida de 007. Ninguna de las dos condiciones es indispensable por sí sola. Falta un paralelo en el que el cambio de una sola condición haga aparecer 522.

- **El grupo contiguo.** Al combinar 003 con 670 o 671 en cualquiera de los dos órdenes hay seis 099, cero 522 simples y dos continuaciones distintas en ocho casos. Los dos últimos son 736.003 en Ab3 y 095f.095f en Db2.
- **Dos grupos.** Si se exige además 003 en el penúltimo grupo, quedan cinco 099 en siete casos. Se excluye Cb11 porque empieza la línea. Ambos recuentos comparten casos y responden a preguntas distintas. [Tablas y denominadores](cruceCabeza.md).
- **Al excluir los textos relacionados.** Al apartar A, C, H, P y Q quedan 32 posiciones tras 670 o 671 en la transcripción con letras. Ninguna presenta un 099 ni un 522 simple. No queda con qué decidir entre las dos figuras en ese contexto. [Control de dependencia](familiaCabeza.md). Las dos identificaciones dudosas de [Fa2](fragmentoF.md) tampoco resuelven la cuestión.

## Qué cambia a ambos lados de 007

| Línea | Figura | Entre la figura y 007 | Referencia | Primer grupo después de 007 | Hasta 752 inclusive |
|---|---|---|---|---|---|
| Ab3 | 099 | 605.003 dos veces | 007 | 600 | 630, 752 |
| Ab5 | 099 | 605.003 una vez | 007 | 600 | 445, 752 |
| Pr3 | 099 | Ninguno | 007 | 605 | 752 |

![Tramos de Tahua, P, Q y H con 007 indicado](espacio/orden605.png)

[Calcos y diferencias entre el impreso y los grupos digitales de la tabla](orden605.md). El impreso separa el segundo 605 de 003 en Ab3 y tiene 445 en el lugar rotulado 630. H presenta un salto de línea y en Q no se puede comprobar el cierre. Los casos de P y Q muestran que el salto no es necesario para el orden 007 seguido de 605.

**La inversión literal de dos signos no basta.** Cambian el número de grupos, las uniones con 003 y el signo posterior a 007. Una posibilidad es que la versión breve conserve la posición a la derecha de 007 con 605 en lugar de 600 y carezca de los grupos de 605 con 003 que Tahua lleva a la izquierda. Hay [otros entornos compartidos por 600 y 605](sitio605.md). Al comparar grupos digitales esta correspondencia cuesta una operación menos que trasladar el 605 de la izquierda. Al separar los componentes hay empate. [Todos los alineamientos](permuta605.md).

Esta comparación no permite asignar antigüedad relativa a las versiones ni deducir una regla de orden de las palabras. Para discriminar las dos posiciones sería decisiva una versión completa con **605.003 antes de 007 y otro 605 inmediatamente después**. Para distinguir las cabezas hace falta un pasaje comparable que alterne entre 099 y 522 conservando el resto. Ninguno de esos dos contrastes aparece en los paralelos comprobados.

## Reproducción

Desde esta revisión de la rama de investigación guardar [tablets.json, versión fijada](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) en `cotejo/tablets.json` y ejecutar `node cotejo/verificarCabeza.js`. [El verificador](verificarCabeza.js) recalcula los siete análisis numéricos y coteja las afirmaciones de conjunto. Probado con Node.js 24.14.0. Las tres transcripciones describen las mismas inscripciones y se comparan por separado. Las láminas tienen fuentes y programas propios en B611, B613 y B614.

## Registro de la serie

- [B608 · Separar el efecto de 003 del de 670 y 671 en la escritura](planCabeza.md)
- [B609 · Qué aporta 003 cuando ya está presente 670 o 671](cruceCabeza.md)
- [B610 · Qué permite anticipar una tablilla a partir de las demás](reservaCabeza.md)
- [B611 · H y Q cambian la barra contigua y conservan la familia 099](lamina003.md)
- [B612 · La ventaja de 670 desaparece al retirar juntas las versiones de la lista](familiaCabeza.md)
- [B613 · Mamari conserva cinco grupos cuando 671.003 pasa a 003.670](colaCuatro.md)
- [B614 · El cambio de lado se ve en el calco y también cambia la unión con 003](orden605.md)
- [B615 · Otros lugares donde alternan 600 y 605](sitio605.md)
- [B616 · La posición después de 007 y la hipótesis de desplazamiento](permuta605.md)
- [B617 · Fa2 podría contener 522 después de 670, pero ambos rótulos están en disputa](fragmentoF.md)
