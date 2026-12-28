# Bv8 sitúa la frase del ariki y Bv5 no repite los signos de Aa8

**B180 · 27 de diciembre de 2026** · [Predicción Bv8](separarHanau.md) · [Contraste entre tablillas](oportunidad076.md) · [Código](bordesBv8.js) · [Resultados](bordesBv8.json)

## Bv8 sin usar las palabras de W17

En todas las líneas recitadas se buscó una terminación 001, un hueco, una terminación 009 y dos copias sucesivas de un par cuyo primer grupo termina en 001. Por separado se buscó *henua*, dos segmentos, *ragi* y una pareja de segmentos con *tagata* y *henua* que se repite literalmente cuatro puestos después. Los filtros se construyeron a partir del pasaje. La unicidad describe estas 83 líneas.

| Referencia | Único lugar gráfico en D1 y D2 | Única ubicación oral |
|---|---|---|
| Izquierda | Bv8 G10, 010.001 | W16, *henua* |
| Interior | G11, **522** | W17, *ku hanau ko te ariki* |
| Derecha | G12, 381.009 | W19, *ragi* |
| Repetición | G13–14 y G15–16, 260.001 – 004.711 | W20–21 y W24–25 contienen la misma pareja de frases |

Se admitieron uno o dos segmentos ante cada uno de los grupos G11 y G12, cubriendo W17–19 y manteniendo *ragi* bajo G12. Ambas posibilidades conservan W17 ante 522. W18 puede ir a cualquiera de los dos. No se supone que cada componente de 260.001 y 004.711 esté traducido. [Voz de Metoro](https://kohaumotu.org/rongorongo_org/metoro/bv08.html) · [Barthel, p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7). En el impreso hay 10.1f – **522f** – 381.9. El signo de [Aa8](centroAa8.md) está rotulado 522y en la p. 45. La igualdad numérica simplifica la fuente.

## La misma expresión en Bv5 y Aa8

Bv5 W24 y Aa8 W96 contienen *mai tae hanau hia*. En Bv5 las dos menciones de *maitaki* W18 y W32, situadas frente a los dos 002, dejan once grupos entre G15 y G27. En Aa8, tanto si se elige W94 como W95 ante 095, W96 queda antes de W98 *maitaki*. Con el siguiente 002 el interior es 093 – 240.024 en G78–79 de D1 y G75–76 de D2.

**No hay un solo componente numérico común a estos dos interiores.** Tampoco lo hay ampliando el tramo de Aa8 hasta el último grupo con 002 en G84 / G82. Bajo estos límites y sin absorber los extremos no hay una grafía fija compartida de la frase. Si la voz añade palabras, las asociaciones que definen los bordes fallan o hay variantes numéricas de un signo, la comparación puede perder una correspondencia real.

Se cotejaron [Bv5, p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7), [Aa8, p. 45](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=3) y [Er8, p. 55](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=13). En Bv5 el impreso da 430.76 y 600.76 al final. En Er8 hay lagunas al principio, pero el final mantiene 11.208 – 470.76 – 739.

## Contraste sugerido por la misma página

Bv9 repite las dos parejas que rodean la zona de 522f en Bv8 y añade 044f. Inspeccionada la voz, aparece *ariki* junto a *kava*, sin *hanau* en la línea. La observación ya es conocida. La prueba consiste en saber si los bordes por sí solos fuerzan ese resultado.

Buscar 045.009.037 – 010.001 y 260.001 – 004.711 en orden en todas las líneas, dejando de uno a tres grupos antes de un grupo terminado en 009 que preceda inmediatamente a la segunda pareja. Comparar todos los lugares de *ragi*, *henua*, *ragi*, *henua* que permitan entre uno y tres segmentos por grupo a partir del primero, sin usar los términos del hueco. Conservar los empates y distinguir si 522 queda forzosamente frente a *ariki*, solo a veces o nunca. Repetir fijando el mínimo de un segmento por grupo y admitiendo omisiones de segmentos escritos solo como sensibilidad. No elegir una alineación por el propio 522.

`node baston/bordesBv8.js I.csv --verificar`
