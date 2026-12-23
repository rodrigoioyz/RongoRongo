# R082 · Cuándo falla completar la tercera repetición

[Predicción](dibujos607.md) · [Programa](periodo3.js) · [Ventanas](periodo3.json)

En H recto 3, la secuencia que empieza en el componente 28 permite pronosticar 001 en el 36. D1 marca 0. D2 da 001 y P y Q conservan 001 en la posición homóloga. La justificación principal son esos paralelos y el rótulo incierto 001! del dibujo. La repetición por sí sola falla incluso en Mamari.

| Prefijo y pronóstico | D1 | D2 | D1 sin solapar | D2 sin solapar |
|---|---:|---:|---:|---:|
| ABC ABC AB → C | 5/9 | 2/6 | 2/4 | 1/3 |
| ABC ABC → A | 15/22 | 12/20 | 6/8 | 6/9 |

Se retiraron todas las líneas de H, P y Q. A, B y C son tres componentes numéricos legibles y distintos, independientemente de su agrupación. Se usan solo los inicios con prefijo completo. En la segunda fila quedaron fuera dos finales de línea en D1 y uno en D2. Para evitar solapamientos se conserva el primer intervalo de prefijo más respuesta y se avanza hasta que el siguiente inicio quede fuera de él. Esta elección de fase afecta el recuento.

Todos los aciertos del prefijo largo proceden de una única línea de S, Sb2 en D1 y Sa2 en D2. En Tahua Ab2 se esperaba 060 y se encontró 666. En **Mamari Cb4** se esperaba 064 y se encontró 380. Ningún caso externo del prefijo largo tenía 001 como respuesta real. Estos recuentos carecen de base para asignar una probabilidad específica a la restitución de 001.

## El fallo de Mamari revela dos maneras de segmentar

Los componentes 17 a 28 de Cb4 son los mismos en ambas matrices.

| Límite izquierdo propuesto | Primera pareja | Intervalo | Segunda pareja | Intervalo | Tercera pareja | Límite derecho propuesto |
|---|---|---|---|---|---|---|
| 380 001 | 660 005 | 064 | 660 005 | 064 | 660 005 | 380 001 |

D1 agrupa 660.005 y D2 separa los componentes. Ambas agrupan 380.001. Una explicación económica de la ausencia del último 064 es que 064 separa tres apariciones de la pareja. También puede integrar las primeras dos unidades y omitirse ante el cierre. El segmento anterior muestra tres 605 700 y un 670, con 380.001 a ambos lados. La repetición de las parejas no autoriza a insertar un tercer 064.

### Control previsto para Cb4

Buscar en las líneas restantes de C y, por separado, fuera de C, todos los intervalos entre dos grupos consecutivos 380.001. Medir cuántos contienen exactamente tres parejas iguales consecutivas más un componente final, o tres parejas iguales con un único componente idéntico entre ellas y sin otro material. Comparar la misma búsqueda con todos los grupos dobles legibles repetidos como límites. Exigir miembros de la pareja distintos entre sí y del componente adicional. Buscar además el patrón de separación con 064 fuera de Cb4 sin imponer los límites. En los segmentos orales de Cb4 identificar, sin ajustar el orden, si hay dos series consecutivas de tres segmentos repetidos o con un término común en cada terna. Conservar las dos segmentaciones gráficas.
