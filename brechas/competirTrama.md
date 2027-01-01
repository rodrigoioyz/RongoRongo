# B932 · ¿Añade la trama ki te ante henua?

[Programa](competirTrama.cjs) · [Asignaciones](competirTrama.tsv) · [Posiciones para cada barra marcada](soporteTrama.tsv) · [Distribución bajo intercambio y márgenes](efectoTrama.tsv)

**La marca no predice de manera fiable el marco de la mención.** En el margen principal de dos W se comparan dentro de una misma línea las marcas con las barras sin marca. Hay doce líneas comparables en RRC. Solo seis contienen variación de *ki te* entre los W asignados. Ca9 aporta una observación llamativa pero no tiene una segunda barra para el contraste interno.

## Qué cambia al admitir todas las soluciones del mismo coste

| Escenario en RRC | Marcada con *ki te* | Lisa con *ki te* | Esperadas con marcada | Cola superior |
|---|---:|---:|---:|---:|
| 1 | 7/19 | 14/46 | 6,04 | 0,357 |
| 2 | 7/19 | 15/46 | 6,24 | 0,420 |
| 3 | 6/18 | 15/47 | 5,90 | 0,630 |
| 4 | 6/18 | 16/47 | 6,10 | 0,695 |

En T y D1 se obtienen 7/16 o 7/17 frente a 7/26 o 7/25, en D2 7/16 frente a 7/25. Las tres ediciones dan 0,296 de cola superior y solo cuatro líneas informativas. Con *fenua* se mantienen las colas principales. En RRC, la cola para *ki te* es 0,750 a distancia cero, 0,469–0,827 a uno y 0,343–0,651 a tres. A dos, las pruebas auxiliares dan 0,468–0,773 para *ki* entre las dos palabras previas, 0,587 para *te* inmediatamente anterior, 0,404–0,456 para *i te* y 0,420–0,584 para *ko te*. Una cola grande no establece equivalencia.

## Regla

1. Solo líneas que contienen una barra marcada. En T y D se usa el número 011. En RRC se unen P y X para esta pregunta sobre cualquier trama. La clase L comprende los grupos con 1 sin h ni hh, incluso compuestos y formas con modificadores externos. No supone identidad visual en todos los casos.
2. Al contrario que el contraste de mera proximidad de [B434](../cotejo/vozOnce.md) y el de menciones cercanas y lejanas de [R135](../mamari/kiTeHenua.md), aquí **ambos tipos de barra compiten por cada W**. Se maximiza el número de parejas ordenadas y después se minimiza la distancia total entre centros y W. Ni las partículas ni la marca intervienen en ese ajuste. Se muestran todas las soluciones a dos W y se agrupan solo las de igual resumen para el cálculo.
3. La unidad es el W con *henua*. Dos menciones en el mismo W no duplican el caso. Si difieren sobre el marco evaluado, se omite ese W para ese marco. Se exige que las dos clases conserven asignaciones dentro de la línea.
4. En cada línea se mantiene fijo el número de barras asignadas por clase y de W con la expresión. Se distribuyen estos últimos por azar entre las posiciones mediante una hipergeométrica. Se convolucionan las distribuciones por línea y se calcula la probabilidad de observar al menos tantos aciertos en marcadas. En la tabla m y l son denominadores, x y z son aciertos, esp es la esperanza. La intercambiabilidad es un modelo de referencia. Las fórmulas repetidas y las dudas de alineación limitan la inferencia.
