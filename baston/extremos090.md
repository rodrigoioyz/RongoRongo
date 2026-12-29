# Los tres terceros grupos se recuperan con 090 sin círculo

**B279–B283 · 28 de diciembre de 2026** · [Programa](extremos090.js) · [Todas las comparaciones](extremos090.json) · [Pregunta inicial](planParentesco.md)

## B279 · Una coincidencia que se perdía al mirar un solo vecino

[B241](quitar021.md) había buscado el mismo contexto inmediato antes y después de retirar 021. [B246](ocultar087.md) había buscado 087 a partir del grupo de la derecha. En [B263](segundaMencion.md) apareció 291 con dos centros distintos. La comparación nueva conserva a la vez la base del primer grupo y el tercero, **dejando que cambie el segundo**.

| Con círculo y 087 | Sin círculo y con otro centro | Lo que viene después en la segunda secuencia |
|---|---|---|
| I4 #82 · 021:090.076 – 087 – **291** | I5 #6 · 090.076 – 013 – **291** | 755 – 755, luego barra |
| I5 #23 · 021:090.076 – 087 – **224** | I6 #94 · 090.076 – 001V – **224** | Barra |
| I6 #53 · 021:090.076 – 087 – **755** | I13 #47 · 090.076 – 013 – **755** | Otro comienzo, 072.076 |

Los campos se cuentan desde uno en [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Las tres filas de la primera columna van seguidas de otro inicio. Se habla de **tercer grupo** porque 291 en I5 no cierra la entrada. Se analizaron las posiciones después de ver el primer cruce. No es una predicción sobre una inscripción reservada.

## B280 · Ocultar la base y el centro

Se extraen ventanas legibles de tres grupos que empiezan con un compuesto terminado en 076, sin que ninguno de los dos siguientes sea otro inicio. Para buscar comparaciones se retiran los inicios que contienen 021 y las ventanas con 087 simple en el centro. Quedan 333 ventanas y 132 bases literales en el inventario general. Cada objetivo solo admite comparaciones en una línea distinta. Se conservan las letras del CSV.

- Para 291 quedan 090 en I5 y 004 en I11. El caso de 004 lleva 021t en el centro.
- Para 224 queda 090 en I6.
- Para 755 queda 090 en I13.

La intersección contiene únicamente 090. Al exigir barra o inicio inmediato tras el tercer grupo desaparecen los dos testigos de 291. Al excluir I4, I5 e I6 en bloque solo se recupera 090 para 755. El control de I13 es el único que sale del tramo inicial de la investigación y conserva un límite inmediato.

En sentido inverso, 090.076 – 013 y 090.076 – 001V ofrecen juntas ocho ventanas. Cinco tienen otros terceros grupos. Por tanto, el cambio de 087 por una de esas dos formas no permite reconstruir la versión marcada en todos los casos.

## B281 · Cuánto depende de la edición

El [texto de Barthel, líneas I4, I5, I6 e I13](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) distingue D291 en ambos pasajes y V13 en el de I5 frente a 13 en I13. En I6 se extrae una duda entre 21 y 90 en el grupo marcado. Los seis lugares se conservan en D1. D2 integra 224 con 222 en I5 y el 001 con 090.076 en I6. Se mantiene la sucesión de componentes, pero no el mismo reparto en grupos. No se cuenta como repetición independiente.

| Criterio | Terceros que se recuperan |
|---|---|
| CSV, sin requerir que el tercero cierre la entrada | 291, 224, 755 |
| Exigir límite inmediato en ambos casos | 224, 755 |
| Excluir la agrupación conflictiva de 224 | 291, 755 |
| Aplicar las dos restricciones | Solo 755 |

Si además se rechaza el 021 dudoso de I6 en la extracción de Barthel, esa última intersección se vacía. Se requiere el cotejo material de ese punto para atribuir plena seguridad al círculo.

## B282 · Comparaciones rivales

En la búsqueda exploratoria de inicios y centros idénticos que reúnen al menos tres terceros distintos hay nueve series. Solo la de 021:090.076 con 087 recupera **todas** sus terminaciones al suprimir un eventual 021 del comienzo y exigir otro centro en otra línea. Si se exige un límite inmediato, se comparan seis series y ninguna cumple la regla completa. Es una comparación asimétrica, ya que la mayoría de las series de control no llevan 021.

Como control más general, cinco parejas de comienzos entre 137 formas iniciales distintas comparten al menos tres terceros grupos en líneas diferentes. Con límite inmediato queda una pareja, 604.076 y 430.076. Compartir tres terceros tampoco individualiza a dos personas. Los datos contienen la versión que ignora letras y uniones.

Al distribuir al azar las 45 marcas de base 090 entre las 333 ventanas de comparación, la posibilidad de cubrir los tres conjuntos de puestos de tamaños 2, 1 y 1 es 0,00436. El programa usa inclusión y exclusión sin reemplazo. Mantener el recuento de cada línea da 0,00435. Sin 224 los valores son 0,03349 y 0,04789. Estos cálculos **no** corrigen la elección retrospectiva del patrón, las muchas búsquedas previas ni las dependencias del texto. No estiman la probabilidad de una traducción.

## B283 · Qué ocurre si 021 distingue dos personas

Se añaden al [modelo de filiación única](ramas087.md) las tres secuencias sin círculo. Se supone, solo para esta prueba, que las dos formas se refieren a dos personas estables, que cada tercer grupo identifica al mismo individuo en los dos contextos y que ambos centros expresan la misma filiación paterna. Si el hijo está a la derecha, cada uno tendría dos padres distintos. Si está a la izquierda, cada uno de los dos hijos tendría tres padres distintos.

| Distinciones adicionales de homónimos necesarias en los seis pasajes | Hijo a la izquierda | Hijo a la derecha |
|---|---:|---:|
| Una sola persona bajo las dos formas de 090 | 2 | 0 |
| Dos personas separadas por 021 | 4 | 3 |

Cada cifra suma, por etiqueta de hijo, la cantidad de padres distintos por encima de uno. Con solo los dos pares en 013 la segunda fila da dos y dos. Con el único par que supera las dos restricciones de B281, dos hermanos podrían compartir un padre si el hijo está a la izquierda. **La fuerza del descarte depende de aceptar al menos dos pares.**

Los datos favorecen estudiar el cambio conjunto de 021 y del grupo intermedio. Pueden cambiar dos relaciones de un mismo participante, los participantes y sus roles a la vez, o el modo de enunciar algo. En particular, distinguir padre y madre, diferentes relaciones sociales o dos fórmulas permitiría compartir el tercer grupo sin contradicción. No se ha identificado ninguno de esos papeles. La mera coincidencia de números no decide la correferencia.
