# B780 · El entorno de dos figuras no permite anticipar el brazo en la tercera

31 de diciembre de 2026 · [Diseño anterior al recuento](planAccion.md) · [Código](predecirAccion.cjs) · [Las 30 combinaciones](predecirAccion.tsv) · [Puntuaciones](puntosAccion.tsv) · [Guía](guia69.md)

**La prueba no demuestra una operación común. Tampoco puede excluirla.** La primera razón es que no hay transferencia clara al ave. La segunda es que hay muy pocas formas simples utilizables de 230 y 027.

## Prueba fijada

Se reservaron todas las apariciones de una base. Con las otras dos se midió cuánto más común es cada vecino entre grupos con 6 que entre grupos sin él, conservando el lado. Se sumaron las dos diferencias. Se retiraron los casos de partida. Las familias de testigos H/P/Q y G/K se bloquean juntas en la última columna, además del propio objeto. No se usan palabras del recitador.

| Figura reservada | Con mano | Sin 6 explícito | Orden correcto con empates a medias | Excluyendo también la familia del objeto |
|---|---:|---:|---:|---:|
| 600 | 7 | 204 | 47,1 % | 49,5 % |
| 230 | 0 | 7 | Sin prueba | Sin prueba |
| 027 | 2 | 33 | 59,1 % | 62,1 % |

La medida es el porcentaje de parejas en que se asigna mayor puntuación al ejemplo con mano. Una clasificación indiferente obtiene 50 %. Para 600 hay 507 parejas en orden correcto, 332 empates y 589 en orden inverso. No son 1428 observaciones independientes. Los siete positivos incluyen tres versiones de un mismo pasaje. No se interpreta el porcentaje como exactitud de traducción.

**Ninguno de los nueve positivos puntuados en la prueba principal comparte un vecino del mismo lado con los positivos de las otras bases admitidos en el entrenamiento.** El 59,1 % de 027 se obtiene al penalizar menos ciertos entornos compartidos con negativos, no porque aparezca una marca común de acción.

## Por qué no hay resultado positivo de 230

Qv2-007 fue uno de los casos que motivaron la pregunta. En el otro, Ia3-122, el grupo que sigue es 381.w.76. La anotación interna no cumple la condición de números completos con sufijo, por lo que el programa lo deja fuera. Un control posterior admite leer solo el borde numérico contiguo y conserva este único positivo. Frente a nueve negativos queda en último lugar con el primer modelo. Un caso no caracteriza la familia.

## Controles

- Al restringir el centro a confianza 4 o 5, el resultado de 600 pasa a 40,6 % y el de 027 a 53,3 %. Al retirar líneas enteras pasan a 42,7 % y 56,0 %.
- En el control posterior «bordes» el ave obtiene 50,6 %. Se conserva la distinción entre un grupo incompleto y uno en que solo hay anotaciones internas.
- «sinListados» retira también todos los 27.6 listados en B770 y el empalme Pr8/Ba10 de B771. Sin ninguna forma con mano para el entrenamiento de 600 ni positivos evaluables en las otras dos bases no se puede medir transferencia.

El resultado cuantifica un límite de la evidencia. Los modelos intentan predecir un **6 escrito**. Una explicación verbal exigiría otra prueba en la que se conocieran las funciones lingüísticas de los pasajes.

Ejecutar `node brechas/predecirAccion.cjs cotejo --verificar` tras [B779](basesAccion.md). Las puntuaciones incluyen todos los casos del modelo principal por base y los positivos de los demás controles. El código calcula las comparaciones antes de redondear. «NA» indica que falta alguna de las clases.
