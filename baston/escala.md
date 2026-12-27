# La predicción de dos campos a la derecha falla en I4

**B116 · 27 de diciembre de 2026** · [Plan](planEscala.md) · [Programa](escala.js) · [Censo y matrices](escala.json)

En la notación de [Barthel, *Grundlagen*, pp. 41–42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=51), h y t indican formas reducidas dispuestas arriba y abajo. El punto indica unión horizontal y los dos puntos señalan superposición vertical. Por eso, el orden de los componentes de 021:090V.076 en I13 #11 no equivale directamente al orden de dos palabras. Se confirmó en D2 la inversión numérica de los dos primeros componentes y el acuerdo de los cuatro campos posteriores. El JSON conserva ambas series.

En 308 entradas estrictas hay 13 campos simples acabados exactamente en h o t. De ellos, diez aparecen en segundo lugar. Nueve pertenecen a entradas de cuatro campos con final distinto, incluidos los ocho casos que motivaron la observación y el 050h ya visto en I2 #111. El décimo rompe la generalización.

### El caso que importa

Al salir de los ocho casos de B115 y apartar I1, se conservan seis posiciones simples con 021h, 021t o 022h. Solo una tiene justo delante un comienzo firme X.076.

**I4, campos 65–71** · 204.076 – 022h – 536s – 005 – 128 – 071 – 599b. A continuación viene 606.076. Después del signo pequeño hay **cinco campos**, no dos. D2 conserva esa misma sucesión numérica desde Ia8 #62. El ejemplo impide usar 022h como señal de una longitud fija. I1 #24 tendría dos, pero le sigue una lectura dudosa y su contexto ya se conocía.

### Agrupación sin X.076

De las cinco posiciones restantes, en dos se conservan exactamente dos campos antes de la frontera. En ambas D2 liga el 021 al campo siguiente.

| Posición del 021h | Anterior | I.csv a partir de 021h | D2 desde la misma secuencia |
|---|---|---|---|
| I2 #33 | 076 suelto | 021h – 530 – 002V | Ia10 #32, 021.530 – 002 |
| I13 #82 | 071 | 021h – 090 – 600 | Ia13 #81, 021.090 – 600 |

En I3 #105 queda un campo y en I9 #65 e I13 #131 no queda ninguno antes de otro comienzo. El análisis no toma esos ceros de longitud como lagunas. La coincidencia de I2 e I13 con [I4 e I6 de B115](campoExtra.md) muestra una **decisión de agrupación que no requiere X.076**. No se puede atribuir al supuesto valor gramatical de 076 una convención que ocurre también sin ese comienzo.

El 022f de I8 no forma parte de esta prueba de tamaño. Los dos 280 siguen siendo dos figuras. Ejecutar `node baston/escala.js I.csv --verificar` después de B115.