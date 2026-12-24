# R220 · ¿Qué cambia si todos los nombres empiezan con «uno»?

24 de diciembre de 2026 · [Listas del verso de H](plantasH.md) · [Prueba inicial](listasExactas.md) · [Programa](plantasH.js) · [Salida](cotejoPlantas.json)

**Una palabra idéntica delante de cada nombre de taro deja intacto el contraste de R213.** Es una propiedad de la medida. El resultado deja abierta la presencia histórica de esa fórmula.

## Experimento

Se mantienen las diez entradas normalizadas de Barthel (1978, apartado sobre los taros), con las mismas tres parejas que comparten una palabra, y se añade una palabra nueva a todas ellas. Se comparan las dos ventanas de nueve entradas, en ambos sentidos, con los intervalos de la Gran San Petersburgo (P). Cada permutación cuenta una vez, por su mejor ajuste. El control no supone que la relación normalizada reproduzca exactamente una de las dos enumeraciones narrativas que compara Davletshin.

| Codificación del modelo de P | Mejor r sin fórmula | Mejor r con una palabra común | Permutaciones iguales o superiores, en ambos casos | p |
|---|---:|---:|---:|---:|
| 008 y 081 juntos | 0,0782684 | 0,0782684 | 408 de 504 | 0,8095238 |
| 008 y 081 separados | 0,2074560 | 0,2074560 | 814 de 1.512 | 0,5383598 |

En las entradas normalizadas cada pareja comparte cero o una palabra. Al añadir la misma palabra a todos los nombres cada valor pasa a uno o dos. El límite de dos palabras compartidas no recorta ninguno de esos valores. La correlación de Pearson resta la media, que también sube una unidad. Por eso la coincidencia se conserva tanto en el orden real como en cada orden permutado. El programa comprueba ambas ventanas y todos los recuentos.

Si se añaden dos palabras comunes, el tope satura las 36 parejas con el valor dos y la correlación deja de estar definida. En listas con parejas que ya compartían dos palabras, añadir una puede cambiar el resultado por el propio tope.

## Qué permitiría poner a prueba el numeral

Una comparación informativa requeriría alternancia. Por ejemplo, dos versiones independientes del mismo nombre, una con numeral y otra sin él, o una serie que cambie de cantidad y conserve el nombre. Habría que fijar de antemano qué signo se espera que cambie y observar si acierta en un segundo pasaje. Un prefijo constante, por sí mismo, es compatible con un numeral, una partícula o una marca de enumeración.

La lista de cinco variedades de plátano que Davletshin (2022, p. 204) atribuye a Estevan Atan y las dos enumeraciones de plantas del Manuscrito E son testimonios distintos. El resultado de los taros no constituye una evaluación directa de los dos pasajes completos de ese manuscrito.
