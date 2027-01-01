# B930 · El mismo par de Keiti admite las dos secuencias orales

[Programa](juntasTrama.cjs) · [Asignaciones y empates](paresJuntas.tsv) · [Resultados](tasasJuntas.tsv) · [Sin asignación entre W contiguos](sinJuntas.tsv)

Se excluyen las frases que ya contienen las dos palabras en un W, objeto de [B921](ordenHenuaRima.md). Se buscan dos W contiguos, uno con *rima* y el otro con *henua*. Fijamos el centro de cada grupo por longitud de la línea. Sin consultar el orden de las palabras, maximizamos el número de parejas y después minimizamos la suma de distancias al punto medio de cada pareja. Se respeta el orden de la voz para recorrer los grupos, incluso en Ev. No se invierte el interior del dibujo. No se reutiliza ningún W. Cada empate se conserva por separado.

| Línea | Calco | Segmentos candidatos | Resultado |
|---|---|---|---|
| Aa4 | [![Ar4-040](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar4-040.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar4-040.png) | 45–46, *ko te henua / ma to rima* | Coincide |
| Aa7 | [![Ar7-079](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-079.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-079.png) | 96–97, *ko te henua / kua oho te rima* | Solo en el conjunto amplio. Si compiten todas las manos gana G78 con dos brazos |
| Bv5 | [![Bb5-010](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb5-010.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb5-010.png) | 11–12 o 12–13 | Una ruta coincide y otra invierte |
| Ev6 | [![Ev6-038](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-038.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-038.png) | 1–2, *te henua / kua vere te rima* | Inverso |
| Ev6 | [![Ev6-037](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-037.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-037.png) | 3–4, *rima / henua* | Coincide |

En RRC, a dos W, se aciertan **2–3 de 4** en la base y **3–4 de 5** con variantes. La regla trivial «siempre *henua* primero» da exactamente los mismos intervalos aquí. Invertir ambos dibujos de Ev6 sigue dando un acierto y un fallo. Los G38 y G37 tienen la misma orientación. D2 solo conserva un par simple en esta posición. La posible segunda pareja oral depende de la segmentación y de que *rima* sea mano. Nada garantiza que un W suelto complete el anterior.

En Bv5 G10 el centro W12 cae sobre *mai tae te vere ki te henua*. La palabra *rima* aparece justo antes y después. El brazo anterior G9, 27.6, compite también por W11. Atribuir el primer *rima* o el segundo a G10 por concordar con lo esperado sería circular. T y D añaden Ev8, cuya base en RRC es 4a.6.

En las tablas, f incorpora *fenua*, r es el margen, lo y hi son los extremos de aciertos y certero cuenta parejas en soluciones únicas, sin garantizar una lectura correcta. El modo manos es diagnóstico. Admite cualquier G con 006 y solo puntúa los pares definibles. Allí aparece una serie de tres 050.006 en Er7, que requiere un control independiente.
