# B606 · El orden de 605 y 007 cambia dentro de un pasaje delimitado por 450.052 y 752

29 de diciembre de 2026 · [Programa](tramo450.js) · [Datos](tramo450.json) · [Serie anterior](entre.md)

**099 se mantiene delante de 007 mientras 605 cambia de lado.** En Tahua hay uno o dos grupos 605.003 entre 099 y 007. En P, 007 sigue directamente a 099 y después aparece 605. La comparación conserva un inicio y un final reconocibles. Hay que distinguir un cambio de posición de una permuta exacta, porque cambian también 003 y otros signos.

## Cómo se delimita la comparación

[B583](entornos522.md) comparó los vecinos inmediatos de las figuras y [B599](ciegoEntre.md) anotó el contacto entre 099 y 007 en H, P y Q. Aquí se seleccionan los intervalos por dos marcas **exteriores**. Se parte de cada 450 y 052 contiguos y se detiene el recorrido en el primer 752, otra apertura, un elemento sin identificar o el fin del renglón. Para encontrar las filas no se exige 099, 522, 605 ni 007. Es una comparación retrospectiva, las marcas se eligieron tras ver los contextos de Tahua y P. No se presupone que en la escritura fueran signos de puntuación.

| Línea y grupos del registro con letras | Desde la figura hasta el primer 752 o el corte | Estado |
|---|---|---|
| Ab3 G16–30 | 099a · 605s.003a · 605s.003a · 007 · 600 · 630es · 752 | Completo |
| Ab5 G25–36 | 099 · 605.003a · 007a · 600 · 445 · 752 | Completo |
| Pr3 G39–47 | 099 · 007 · 605bs · 752 | Completo |
| Hr3 desde G46 | 099 · 007 | El comienzo de Hr4 aporta 605s y 752 si se admite el cruce |
| Qr3 desde G34 | 099b · 007 · 605 | La continuación es incierta y no se restituye |

Se encontraron ocho aperturas en el registro con letras y en D1. Las otras tres son las primeras aperturas de H y Q, que se reinician, y un caso de Pv4 que llega a una duda. D2 tiene nueve aperturas, incluida una en Qb5 que tampoco se cierra. Las tres transcripciones conservan los mismos tres intervalos completos en una sola línea. Si se permite el renglón siguiente entra también H. H, P y Q pertenecen al mismo paralelo. Ab3 y Ab5 son dos versiones en una pieza. Los cinco lugares no equivalen a cinco textos independientes.

En Ab5 hay además un 605.003 antes de la figura. Por tanto Ab3 y Ab5 tienen **dos** componentes 605 dentro de cada intervalo completo, aunque se distribuyen de distinta forma a ambos lados de 099. Contar solo los que separan 099 de 007 daría la impresión de una pérdida. No se puede decidir si uno se desplazó o si cambiaron dos lugares distintos.

## Una pista en el grupo anterior

[Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=63) ya inventarió la forma 670.003. En los cinco casos estrictos del impreso sigue 099 cuatro veces, en Ab3, Ab5, Cb12 y Qr3. La otra aparición de Ab3 lleva 736.003. Al incluir el orden inverso de Cb11 y la variante D670.003 de Db2 se llega a cinco de siete. El grupo siguiente en Db2 es 095f.095f. Cb8 con 671.003 se reserva como control distinto. La codificación numérica digital no conserva todas las distinciones del impreso.

Fuentes para comprobar los trazos y las transcripciones de [Tahua](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=4), [Mamari y D](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=10) y [H, P y Q](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=17). Las etiquetas de la tabla corresponden a [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Por ejemplo, Barthel transcribe 445s donde el registro digital pone 630es en Ab3. No se corrige una edición con otra.

Guardar ese archivo en `cotejo/tablets.json` como en [B605](entre.md#reproducción) y ejecutar `node cotejo/tramo450.js --verificar`. El programa utiliza únicamente las secuencias gráficas. El campo *firma* conserva los cuatro números de interés en todo el intervalo, antes y después de la figura.
