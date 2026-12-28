# Nacer, ser el nacido y recibir un nombre

**B141 · 27 de diciembre de 2026** · [Pregunta](planHauResultado.md) · [Cálculo de límites](ordenIntransitivo.js) · [Resultados](ordenIntransitivo.json)

## Una restricción independiente tanto del Bastón como de Metoro

En [Kieviet, *A grammar of Rapa Nui*, p. 377, tablas 8.1 y 8.2](https://refubium.fu-berlin.de/bitstream/handle/fub188/21959/124-3-581-1-10-20170124.pdf?isAllowed=y&save=y&sequence=1#page=398), el primer par de filas de orden reúne dos tipos de cláusula. S es el sujeto de una intransitiva. A es el agente de una transitiva sin objeto explícito en ese par de filas. El 93,4 % publicado agrupa ambos. Para un verbo como *poreko* interesa aislar S. No usamos aquí las 102 transitivas de dos argumentos de B112.

En el estrato antiguo hay 703 S y 39 A de esa clase. De los 742 casos, 693 tienen primero el verbo. Aun atribuyendo a A todos sus 39 casos posibles en ese orden quedan **654 S después del verbo**. Si todos los A fueran anteriores al verbo, serían 693 S posteriores. El programa recorre las 40 distribuciones que permiten las sumas sin asignar probabilidades a ninguna.

| Estrato de los textos | S expresos | Mínimo con verbo antes de S | Máximo | Intervalo compatible |
|---|---:|---:|---:|---:|
| Antiguo | 703 | 654 | 693 | 93,03–98,58 % |
| Reciente | 1.631 | 1.324 | 1.491 | 81,18–91,42 % |

Estos son límites aritméticos condicionales a los recuentos de la fuente. Las tablas no cuentan solo nacimientos ni limitan la muestra a las cláusulas con oblicuo expreso. Los intervalos no miden la probabilidad de una traducción. Los textos clasificados como antiguos son testimonios lingüísticos posteriores a la producción de muchas inscripciones. No se presupone una gramática idéntica.

**Control de consistencia.** La versión consultada muestra 2.345 en el total S, mientras 703 + 1.631 y 4.879 − 2.545 dan 2.334. Las columnas de cada época sí cuadran internamente y con la tabla de orden. Solo se emplearon esas columnas. No se corrigió el original ni se presupone el origen de la discrepancia.

## Cuál de dos nombres sería el resultado

En la misma gramática, §8.8.2.3, pp. 431–432, un complemento oblicuo, por ejemplo uno introducido por una preposición, suele seguir al sujeto. La anteposición también existe, como muestra (175), que adelanta el destinatario de un movimiento. En (181) se distingue el hablante del destinatario pospuesto. Son ejemplos de orden, no de creación. No hay frecuencia conjunta de los tres puestos que permita multiplicar porcentajes.

Los ejemplos (152) y (153) de *poreko* identifican al nuevo participante después del verbo, incluso con *ko*. En **(154)** el sujeto es el niño. El nombre propio llega después de otro predicado, *nape*. Esta última construcción hace inválido equiparar siempre el puesto del sujeto con el del nombre que se le da. En (183), en cambio, una relación con una mujer y el desarrollo de un niño se expresan mediante predicaciones sucesivas.

| Hipótesis sobre los tres grupos gráficos | Restricción que da el rapanui | Lo que aún exige |
|---|---|---|
| X.076 es toda la predicación inicial de nacimiento, seguida de sujeto y oblicuo | La opción ordinaria sitúa al nacido en **Y** y al complemento en Z. | Distinguir un oblicuo de una segunda expresión referida al niño. |
| X.076 es el verbo, Y designa al niño, Z su nombre | El referente puede ser el mismo en Y y Z. | Mostrar si hay aposición o una segunda predicación de nombrar. |
| X es un participante, 076 expresa la primera relación, Y el segundo participante y Z el producto | El [canto](formulasCanto.md) ofrece un paralelo de género con un segundo enlace antes del resultado. | Explicar cómo se recupera ese segundo enlace. |
| Y es verbo y Z sujeto | El verbo precede al sujeto igualmente. | Identificar la función de X.076 antes del verbo. |

La restricción **verbo antes que sujeto** por sí sola no distingue las parejas X.076–Y, X.076–Z e Y–Z. Si el verbo fuera final con el sujeto ya escrito antes, el orden sería minoritario en el modelo de una sola cláusula intransitiva. El material oral no identifica un grupo verbal del Bastón por sí mismo.

`node baston/ordenIntransitivo.js --verificar`
