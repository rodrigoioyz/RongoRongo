# Dos formas de dejar solo el extremo tras 090.076

**B143 · 27 de diciembre de 2026** · [Predicción](planOmitirY.md) · [Programa](omitirY.js) · [Casos, controles y distribución exacta](omitirY.json)

Hay 34 entradas breves estrictas. De 218 tríos, 78 tienen una entrada breve con el mismo X.076 en otra línea. **Dos** conservan Z. En ambos, la entrada larga termina en una barra común a las dos transcripciones y la breve carece de barra antes del siguiente comienzo. Ninguno conserva el siguiente grupo. Son semejanzas internas, sin señal de que narren el mismo acontecimiento.

| Trío | Grupos | Sigue | Entrada breve | Grupos | Sigue |
|---|---|---|---|---|---|
| I7#60 | 090.076 – 001V – 071 | 099.076 | I4#110 | 090.076 – 071 | 633.076 |
| I6#64 | 090.076 – 013 – 070 | 202.076 | I14#69 | 090.076 – 070 | 073.006.076 |

Sin distinguir letras quedan 217 tríos elegibles y 84 con oportunidad. Salen los mismos dos casos. Entre las seis entradas con Z duplicado, tres tienen alguna entrada corta en otra línea con ese X.076 y ninguna conserva el extremo en la forma reducida propuesta.

## Comparación con desplazamientos de los extremos por línea

Se evaluaron por convolución exacta 32.701.994.525.491.200 combinaciones de giros, incluidas las identidades. El número medio de coincidencias es 1,31. **El 38,2 % da dos o más** tanto en la comparación literal como en la numérica. El control mantiene los extremos y los inicios de cada línea, pero no su asociación. No muestra que el conjunto con dos coincidencias sea inusual. Los dos criterios usan el mismo material.

El [calco de I7 contrastado en B85](puestoZ.md) permite revisar la barra tras 071. Para la breve de I4 se conserva [la lectura de B102](mismoInicio.md). El 071 que es Z en I7 también puede ir inmediatamente detrás de 090.076 y dejar después otro grupo en I14. En el caso de 070 hay inicios comparables en [I3 e I4](movilidad.md). La hipótesis de omitir una designación personal no es la única que lo explica.

## Comprobación que se desprende de los dos casos

Auditar los dos finales como candidatos que alternan en tres contextos con idéntico X.076. Exigir forma breve, una aparición como Y y otra como Z en tríos, las tres en líneas distintas. Verificar en qué líneas de D1 y D2 se conserva cada cadena hasta el grupo con 076 que sigue, sin convertir 070 y 071 en variantes de un mismo signo. Separar una entrada que cambia de límite de un desacuerdo de código o de agrupación. Es una auditoría de estos hallazgos ya conocidos.

`node baston/omitirY.js I.csv --verificar`
