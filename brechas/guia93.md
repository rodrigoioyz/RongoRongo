# B1101–B1114 · El efecto de la edición, los grupos gráficos y los cantos en la prueba de Q

2 de enero de 2027 · [Serie anterior](guia92.md) · [Protocolo inicial](https://github.com/rodrigoioyz/RongoRongo/commit/243b85b07e5840c6431123eb2fa5cb5d13f21f8a) · [Método y programas](metodo93.md) · [Citas de Campbell](fuentes93.md)

**El 5/12 del Museo Fonck depende de cómo se eligen los glifos.** Solo con cambiar el desempate de D1 cae a 2/12. El orden gráfico aporta información al ajuste, pero también mejora las asociaciones silábicas alteradas. No se obtiene una lectura comprobada.

![Primeros puestos con Q y puntajes del original frente a dos formas de alterar el orden](lamina93.svg)

## B1101–B1105 · Qué cambia de D1 a D2

En cada sorteo se optimiza por separado la referencia y cada una de 39 versiones con las asociaciones silábicas permutadas. Se cuenta un primer puesto cuando la referencia supera al mejor de esos controles. Los doce sorteos comparten las fuentes. El criterio exploratorio fijado en la serie anterior pide seis o más primeros puestos en las dos ediciones para la misma pieza y tratamiento. Se usa un solo representante entre H, P y Q. «Con Q» designa el corpus que incluye esa pieza, mucho más largo que Q sola.

| Cambio respecto de D1 con Q y fusión de mano | Signos | Selección habitual | Lista y orden de índices fijos de D2 |
|---|---:|---:|---:|
| Ningún cambio | 9.881 | 5/12 | 3/12 |
| Solo Q de D2 | 10.014 | 4/12 | 1/12 |
| Solo las otras nueve comunes de D2 | 9.767 | 2/12 | 2/12 |
| Solo los nueve soportes adicionales | 10.258 | 2/12 | 3/12 |
| Todos los cambios | 10.277 | 1/12 | 1/12 |

Al comparar los [soportes](soportes93.tsv), Q pasa de 754 a 887 componentes distintos de cero y de 675 a 853 transiciones utilizables. En las [18 líneas de Q](lineasQ93.tsv) se cuentan 196 ceros en D1 y 48 en D2. Los ceros son cortes en la matriz y no cuantifican por sí solos el daño físico. El mayor aumento de signos se da en Qr9/Qa9, de 21 a 54. Los otros nueve soportes comunes suman 114 signos menos en D2. Los nueve adicionales aportan 377.

### Un empate altera el resultado sin cambiar la tablilla

- En D1, 067 y 400 tienen 56 apariciones cada uno. Seleccionar 400 en la posición 40 reduce el recuento de cinco a dos primeros puestos. La puntuación de frecuencia para esa posición permanece igual, pero cambian los pares observados y esperados. Con el mismo conjunto reordenado según D2 se obtienen tres. Ese último cambio afecta al optimizador, pues cada índice recibe un arranque concreto y la búsqueda es finita.
- En D2, 073 y 304 tienen 60 apariciones cada uno. Sustituir 073 por 304 lleva el resultado de uno a cero.
- En los dos extremos habituales se reconstruyen exactamente los mismos 40 tipos y matrices aplicando únicamente 064 → 006 en vez de los diez pares. Las nueve fusiones restantes quedan en la categoría residual del modelo de Q. Esto no demuestra equivalencia lingüística. En el cruce local100 y al invertir el empate de D2 sí entra 304.

En la selección habitual, promediar los seis caminos de D1 a D2 reparte la pérdida de cuatro primeros puestos entre Q (−0,83), las otras nueve comunes (−1,33) y las adicionales (−1,83), con redondeo. Con índices fijos, los cambios respectivos son −1, −0,5 y −0,5. La pérdida de margen medio frente al mejor control recae sobre todo en las otras nueve comunes en ambas variantes (−13,64 y −7,84 puntos). El cambio exclusivo de Q con selección habitual incluso mejora el puesto medio de 4,83 a 3,75, aunque pierde una victoria. No hay una causa única estable.

[Identidades y firmas de cada entrada](tipos93.tsv) · [Ocho cruces y empates](resumen_fact93.tsv) · [Márgenes](margenes93.tsv) · [Caminos](caminos93.tsv) · [Puntajes nuevos](puntajes_fact93.tsv)

## B1106–B1107 · ¿Se conserva 670 junto a 003?

Qr3 en D1 y Qa3 en D2 comparten la ventana de nueve componentes **600 003 385 003 670 003 099 007 605**. Las cifras corresponden a las matrices aplanadas de este análisis. La [transcripción RRC de la serie 91](guia91.md) representa parte de esa zona con otra segmentación. El modelo de cuarenta tipos ve el enlace 670 → 003. El 099 queda fuera. Por construcción se pierden detalles de la fórmula que se intenta interpretar.

En D G I R S, al excluir tanto la familia H/P/Q como los cuatro soportes asociados a Metoro, solo queda un 670 → 003 de veinte apariciones de 670 en cada matriz. D1 Db2 y D2 Db5 conservan el mismo tramo de 22 componentes. La media esperada bajo barajado interno con extremos fijos es 0,517 y 0,561. La probabilidad condicional de al menos un contacto es 0,440 y 0,463. Ninguno de los cuatro pares exteriores supera el control de Holm. Los nueve soportes adicionales de D2 no aportan otro ejemplo.

La [revisión 3D de Échancrée de Lastilla y colaboradores, fig. 17](https://doi.org/10.1093/llc/fqab045) registra 667/670 en ese punto. Si se deja fuera el caso dudoso, desaparece el único ejemplo exterior en esas cinco piezas. El orden local de cuatro terminaciones 003 sigue mereciendo atención gráfica. No queda demostrado un sonido ni una abreviación. Este resultado mide contactos entre componentes contiguos, tanto internos como externos a cada grupo.

[Diseño de la extensión](extension93.md) · [Cuentas exactas y localizadores](pares93.tsv) · [Programa](pares93.py)

## B1108–B1110 y B1112 · ¿Qué parte del resultado sobrevive sin el orden?

Las tres columnas centrales muestran la media de la función de ajuste de la serie 92. En ambos barajados se mantienen los extremos del tramo y la cantidad de cada tipo. Al mover grupos completos se respeta además el orden de sus componentes. Los 39 órdenes son los mismos entre sorteos. El rango de la media del original fue 1 de 40 en los cuatro tratamientos bajo cada control.

| Referencia con Q y mano | Original | Barajar componentes | Barajar grupos | Original supera los 39 órdenes por grupos | Ganancia real supera las 39 alteradas con el primer barajado de grupos |
|---|---:|---:|---:|---:|---:|
| Fonck D1 | 352,7 | 9,8 | 266,2 | 12/12 | 2/12 |
| Fonck D2 | 312,4 | 7,6 | 224,0 | 12/12 | 1/12 |
| Mineduc D1 | 288,3 | 5,6 | 242,3 | 9/12 | 0/12 |
| Mineduc D2 | 281,2 | 6,2 | 207,5 | 12/12 | 1/12 |

Al conservar los grupos permanecen intactas 2.601 transiciones internas de 9.215 en D1 y 2.651 de 9.624 en D2. También se conservan completos los dos grupos extremos. Así se entiende por qué el barajado de componentes, que destruye muchas más relaciones, resulta un control poco exigente. La ventaja que persiste frente al barajado de grupos es compatible con restricciones de orden entre grupos, incluidas fórmulas o repeticiones gráficas.

**Hay dos preguntas distintas.** Primero, con la referencia mantenida, el texto original vence a los 39 barajados por componentes en 48 de 48 comparaciones y a los 39 barajados por grupos en 45 de 48. Segundo, para el primer barajado se calcula cuánto sube el puntaje al restituir el orden bajo cada una de las 40 asociaciones. De los 1.872 controles con asociaciones alteradas también mejoran 1.872 en el primer caso y 1.854 en el segundo. El incremento real supera a todos los incrementos de control en solo 6 y 4 de 48 comparaciones, respectivamente. Son contrastes emparejados sobre un único barajado en cada modalidad. No son 48 experimentos independientes.

| Control | Plan | Medias por edición | Puestos | Ganancias | Detalle por sorteo | Puntajes |
|---|---|---|---|---|---|---|
| Componentes | [B1101](plan93.md) | [Medias](orden93.tsv) | [Puestos](resumen_orden93.tsv) | [Ganancia](ventaja93.tsv) | [Diferencias](diferencias93.tsv) | [Valores](puntajes_orden93.tsv) |
| Grupos | [B1109](grupos93.md) | [Medias](bloques93.tsv) | [Puestos](resumen_bloques93.tsv) | [Ganancia](ventaja_bloques93.tsv) | [Diferencias](diferencias_bloques93.tsv) | [Valores](puntajes_bloques93.tsv) |

## B1111 y B1113 · Citas de Campbell con las doce configuraciones

La [auditoría de fuentes](fuentes93.md) reúne 9 citas agrupadas en 8 unidades, con 431 palabras y 811 núcleos vocálicos. Se excluyeron 4 citas adicionales por solapamiento con los repertorios anteriores. No se localizó una descarga verificable de las 23.274 sílabas que describe [Korovina, 2026, tabla 1](https://aclanthology.org/2026.lt4hala-1.16.pdf#page=3). Las citas intermediarias están seleccionadas por su interés para estudios de rongorongo. No constituyen un conjunto independiente de esas hipótesis.

| Representante | D1 base | D1 mano | D2 base | D2 mano |
|---|---:|---:|---:|---:|
| H · Gran Santiago | 4/12 | 6/12 | 3/12 | 4/12 |
| P · Gran San Petersburgo | 3/12 | 4/12 | 3/12 | 3/12 |
| Q · Pequeña San Petersburgo | 5/12 | 6/12 | 2/12 | 5/12 |

Para Q con mano, solo los sorteos 5, 7, 8 y 12 ganan en ambas ediciones. Se alcanza el umbral en D1 y falta una victoria en D2. En D1, Q sin fusionar obtiene un puesto medio mejor que al fusionar (2,17 frente a 3,42). El incremento en primeros puestos no resume toda la distribución. La prueba original con el orden aleatorio global de D2 P base da 0/12. En las simulaciones de la misma colección, tanto el control interno como la reserva de cuatro unidades de prueba dan 10/12.

### La reserva revela por qué los primeros puestos pueden engañar

| Control posterior con las citas | D1 | D2 |
|---|---:|---:|
| Q con mano y el otro glifo en el empate | 4/12 | 5/12 |
| Q con mano, grupos barajados una vez, referencia frente a 39 asociaciones alteradas | 3/12 | 1/12 |
| Ganancia al restaurar el orden mayor que todas las ganancias de control | 1/12 | 1/12 |

En las tablillas, el puntaje de la referencia sube con el orden original en los doce sorteos de las dos ediciones frente a ese primer barajado. Sucede también en 459 de 468 controles en D1 y 465 de 468 en D2. El resultado de 6/12 en D1 es sensible al glifo elegido en el corte y no permite identificar un signo.

En los **textos simulados de reserva**, el ajuste de la referencia real empeora en los doce sorteos al mezclar las posiciones. La media baja de 22,12 a 10,94. Sin embargo, se mantienen **10/12 primeros puestos** en ambos tratamientos, nueve en los mismos sorteos. El indicador de victorias puede ser alto aunque se destruya el orden original. Este control se aplica a las simulaciones de los cantos. No estima directamente una tasa de falsos positivos en las tablillas.

[Resultados de las citas](resumen_citas93.tsv) · [Puntajes](puntajes_citas93.tsv) · [Diseño posterior](control93.md) · [Comparación de los controles](resumen_control93.tsv) · [Puntajes de los controles](puntajes_control93.tsv)

## B1114 · Balance de la auditoría

Los [programas de comprobación](metodo93.md) cuentan 24.288 entradas de ajuste diferentes en los cinco lotes nuevos. Se conservaron los puntajes anteriores para los extremos de los cruces y los órdenes originales correspondientes. Una segunda implementación comprobó el mejor de los ocho inicios en 33 registros con diferencias absolutas por debajo de una billonésima. Las comprobaciones del cálculo no validan los supuestos del modelo ni convierten los sorteos en nuevas inscripciones.

Los resultados justifican separar la **composición interna de los grupos** del **orden entre grupos**. Las asociaciones alteradas también aprovechan estas regularidades. La distinción más útil para una futura lectura sería exigir que una propuesta fijada en un conjunto prediga posiciones inéditas en otra familia de textos, sin volver a elegir los signos ni reajustar las correspondencias en la familia de prueba. El contraste actual optimiza de nuevo cada configuración. No produce una tabla verificable de sonidos o palabras.
