# El mismo 013 frente a 110y y 200

**B406** · [Programa](crucesCopias.js) · [Direcciones cotejadas](crucesCopias.json) · [Comparación local anterior](tramosFinales.md)

El análisis público de [rochal/rongorongo](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/allographs.md) permite distinguir una comparación entre dos copias de una observación independiente. Su [lista de pares](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/allograph_pairs.csv#L13-L14) anota una vez 013 con 110 y una vez 013 con 200. El propio autor deja ambos por debajo de su umbral para proponer variantes de un signo. Se verificó aquí **qué posición física de la transcripción se reutiliza**.

## Una sola posición de Q, dos alineaciones

| Fila del archivo de paralelos | Inicio en H | Inicio en Q | Primer final H / Q | Segundo final H / Q |
|---|---|---|---|---|
| [26](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L26) | Hr05@52 | Qr05@44 | 110y / **013** | 200 / 200 |
| [33](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L33) | Hr05@52 | Qr05@40 | 110y / 110a | 200 / **013** |

H permanece fijo. El comienzo en Q retrocede cuatro grupos, exactamente la longitud de una entrada. Buscando las cadenas de Q completas y con letras en la otra transcripción, ambas contienen **Qr5 #47** como único 013. Las dos comparaciones son incompatibles si cada entrada de Q debe tener un solo lugar frente a H. El 200 que sigue en Q queda emparejado con el 200 de H en la primera opción. La segunda lo deja fuera del tramo. Esto explica la preferencia posicional por la primera sin convertir 110y en sinónimo de 013.

El [programa de origen](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/scripts/allographs.py) clasifica por el primer componente y suprime letras antes de comparar. Por eso 110a y 110y pueden contar como coincidencia. La notación @ del archivo se conserva separada de #, que cuenta desde uno en la otra transcripción.

## Dos controles sobre el recuento

- **008 y 551.** Las filas [9](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L9) y [69](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L69) comparan H con P y P con Q. En las dos se reutiliza **Pr5 #47, 008.061** frente a 551d antes de 200. El criterio del programa distingue los pares de caras. Son dos cotejos de la misma entrada en tres versiones. Tampoco se observó aquí 008 aislado frente a 551.
- **200 con 050 o 132.** Los [seis intercambios de componentes](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/allograph_components.csv) se concentran en las filas [12](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L12) y [65](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv#L65). Cada uno de los grupos Qv8 #18, #20 y #23 aparece dos veces, una frente a P y otra frente a H. Hay tres posiciones en una misma secuencia de Q. P presenta 050d, H presenta 050a y Q presenta 132 o 132a. El 200 se conserva en las seis comparaciones. La cuenta no permite identificar un título ni decidir el valor oral del acompañante.

**Alcance.** El recuento por parejas de copias responde a cuántas comparaciones difieren. Para evaluar una equivalencia lingüística también hay que contar cuántos lugares distintos las originan. Este control identifica dependencias entre filas. No calcula una nueva significación estadística, ni aporta un nuevo testimonio grabado.

## Reproducción

Usar [parallel_runs_fuzzy.csv](https://raw.githubusercontent.com/rochal/rongorongo/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv) y [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) de los commits enlazados. Desde la raíz, ejecutar `node baston/crucesCopias.js parallel_runs_fuzzy.csv tablets.json --verificar`. Se validan ambas huellas, las filas del CSV contando la cabecera como 1 y la unicidad de las cadenas en las líneas buscadas. El campo j cuenta desde cero dentro de la coincidencia. Se comparan grupos completos al situar los testigos en P y Q. Para H en las filas 26 y 33 se comprueba la misma dirección y el mismo comienzo literal de diez grupos en el CSV.
