# ¿La terminación viaja con la misma figura?

**B133 · 27 de diciembre de 2026** · [Diseño anterior al cómputo](planTresNombres.md) · [Cálculo](movilidad.js) · [Casos y direcciones](movilidad.json)

De 218 tríos, 213 tienen tres bases diferentes al retirar la terminación. Dentro de I, al comparar tríos estrictos de líneas distintas, **ninguna pareja** conserva las tres bases completas, ni siquiera cambiando su orden. Fuera de I tampoco aparece una ventana con el mismo conjunto. No se puede medir si 076 acompaña a una base al cambiarla de lugar.

| Matriz externa | Ventanas sin 076 | Solo en el primer grupo | Solo en el segundo | Solo en el tercero | Coincidencias nuevas de tres bases |
|---|---:|---:|---:|---:|---:|
| D1 | 6.848 | 41 | 41 | 44 | 0 |
| D2 | 7.273 | 56 | 55 | 55 | 0 |

Las columnas centrales cuentan ventanas admisibles antes de buscar correspondencias. Una misma aparición de 076 puede caer en varias ventanas. Son recuentos dependientes. No se repuntúa la identidad marcada en la voz ya estudiada en [B127](puenteVoz.md). Los números ignoran letras y exigen grupos enteros. Se excluye 076 aislado en el interior de la ventana.

## Hasta dónde llega la comparación

Sin marca, X – Y tiene 47 apariciones de 20 formas en D1 y 53 de 22 en D2. Y – Z tiene 27 de 15 y 34 de 19. Solo en cuatro entradas se documentan **ambas parejas por separado** en ambas matrices. El criterio de este último desglose se añadió al observar los totales de parejas. No exige que ambas ediciones las sitúen en el mismo lugar.

| Campo de I.csv | Bases | Lo que se puede auditar |
|---|---|---|
| I6#23 | 002 430 090 | El final en Aa2, grupos 33–34 |
| I4#79 | 090 070 600 | El comienzo en Aa2, grupos 36–37 |
| I3#3 | 090 070 200 | El mismo comienzo de Aa2, una sola observación |
| I3#15 | 700 430 002 | Los dos finales de [B131](finalesVoz.md). Se pierde la letra de 430y. |

En Aa2, 430 – 090 y 090 – 070 **están separados por 011**. Sigue 048 y a continuación 076 independiente según ambas matrices. Esto permite comprobar una posible alineación local mediante la repetición de 090, pero no aporta un ejemplo de 090.076 – 070 ni reúne las dos mitades de una misma entrada. En el JSON, las direcciones externas empiezan en uno y siguen el orden de cada matriz. Se conserva por separado el localizador de I.csv.

`node baston/movilidad.js I.csv --verificar`
