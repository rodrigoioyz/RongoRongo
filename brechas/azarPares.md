# B726 · ¿Cuán excepcional es hallar una pareja en tres familias?

30 de diciembre de 2026 · [Plan anterior a las simulaciones](https://github.com/rodrigoioyz/RongoRongo/blob/f994656002757610c838d384edcd59aee19c653c/brechas/planPares.md) · [Comparación con la bibliografía y las variantes](comparadores.md) · [Código](azarPares.cjs) · [Resultados](azarPares.tsv) · [Distribuciones](distribucionPares.tsv) · [Posiciones de la fórmula](movilidad.tsv)

**El resultado de B721 se conserva como descripción del corpus. Su singularidad, por sí sola, tiene poca fuerza como evidencia de una fórmula.** Con dos reordenamientos distintos de T es frecuente encontrar al menos una combinación que se extienda a tres familias. Sigue siendo útil estudiar por qué cambian las continuaciones de A, Q y R.

## La pregunta

[B725](comparadores.md) encontró 648 combinaciones numéricas distintas en 758 encuentros de dos campos consecutivos de dos componentes completos. Sólo 306.003 – 028.095 se encuentra en tres familias. Esa secuencia se eligió tras conocer los textos. Para comparar su singularidad con lo esperable al buscar en todo el conjunto, en cada simulación se cuenta si **cualquier** combinación numérica satisface el criterio. No se usa la probabilidad de obtener exclusivamente los cuatro números que atrajeron la atención.

## Controles

Se conservan los 2 600 campos completos de dos componentes, el orden interno de cada uno, los lugares de las uniones, las ubicaciones de los cortes y las familias de B721. Cada permutación parte del original. En el modelo por línea los campos se intercambian dentro de su línea de origen. En el modelo local sólo dentro de una serie contigua de esos campos. Este último conserva además qué grupos suelen encontrarse juntos. En ambos se aplican 9 999 permutaciones uniformes sin reemplazo por conjunto, con las semillas indicadas en el TSV.

| Intercambio | Lugares que pueden cambiar | Simulaciones con al menos una combinación en tres familias | Fracción con ajuste |
|---|---:|---:|---:|
| Misma línea | 2 579 | 3 876 de 9 999 | 38,77 % |
| Misma serie contigua | 1 181 | 6 144 de 9 999 | 61,45 % |

La fracción es (casos iguales o superiores al observado + 1) / (simulaciones + 1). **No es la probabilidad de que 306.003 – 028.095 carezca de sentido ni la de obtener esa secuencia concreta.** El criterio es que haya una combinación cualquiera en tres o más familias. En el control local las series de Qr8, Qv4 y Rb1 sólo permiten intercambiar los dos campos de la pareja. En Ab2 hay tres campos disponibles. En los cuatro lugares ambos campos del inicio son distintos y pueden cambiar de orden.

Como control secundario, hay 11 combinaciones en al menos dos familias. Ninguna de las 9 999 permutaciones por línea alcanzó once. Entre las locales sí lo hicieron 1 283, con fracciones ajustadas de 0,01 % y 12,84 % respectivamente. El resultado depende mucho de conservar la vecindad de los campos. Esta comparación no identifica un mecanismo de copia ni la función lingüística de las combinaciones.

## Alcance

El control es exploratorio. El plan se publicó tras conocer B721 y B725. La longitud, el corpus, la normalización y el tipo de agrupación ya se habían elegido. Los textos no son necesariamente independientes. Una prueba lingüística necesitaría una predicción ajena a esa elección. Se mantienen [los criterios para material nuevo](reserva.md), en particular la búsqueda de 028–095 con un antecedente conservado distinto de 003.

Con las entradas de [B710](../signo028/metodo.md), ejecutar `node brechas/azarPares.cjs DATOS --verificar`. El programa comprueba los resultados observados y coteja un segundo método de recuento en el original y en 21 simulaciones de cada control. Para B725 se usa `node brechas/comparadores.cjs DATOS --verificar`. Estas siete tablas son adicionales a las 24 de B723.
