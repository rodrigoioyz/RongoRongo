# B981 · Localizar 074 sin consultar las palabras en disputa

[Programa](interpolarHua.cjs) · [Referencias retenidas](referencias074.tsv) · [Calibración](calibracion074.tsv) · [Proyección individual](proyeccion074.tsv) · [Variantes del cálculo](clases074.tsv)

**Qué cambia respecto a B969–971.** Aquí se calcula una posición fraccionaria entre referencias locales de otras familias. Se conservan candidatos distintos para el objeto aislado y sus variantes. No se rota la voz ni se reaprovecha el resultado de la búsqueda a dos W. Es un análisis retrospectivo. La lista de nombres de calabaza incorpora *hue* tras reconocer la repetición en Ab6.

Se usan grupos de una sola parte de las familias 001, 005, 007, 008, 040, 053, 070, 095, 280, 600, 700, 755 y 760. Las expresiones están en el programa. Se permiten al principio cuatro W de desviación de la posición proporcional. Por programación dinámica se conserva el mayor número de correspondencias en orden, sin repetir un W. En caso de empate se prefiere la menor suma de distancias y después el primer camino encontrado. Se interpola entre los dos puntos vecinos usando los extremos virtuales de la línea cuando hace falta. En la tabla de proyecciones los extremos se expresan como número de familia, orden del grupo en el sentido de la voz y W. El examen usa la posición sin redondearla, con tolerancia de un W.

**Comprobación interna.** Se retira una de las trece familias de las referencias y se intenta localizar su propio término. Repitiéndolo con cada una, con coordenadas fraccionarias se pasa de 300/583 a 388/583 en T y de 324/638 a 420/638 en RRC. Redondeando antes de dar el margen se pasa de 358 a 417 en T y de 387 a 450 en RRC. Ninguna cifra mide exactitud de lectura. Una palabra repetida en la línea puede producir un acierto fortuito.

| Forma en T | Grupos | Cerca de hua | Cerca de huaga | Cerca de hue, hipu, hipuga o ipu |
|---|---:|---:|---:|---:|
| 074 aislado | 4 | 1 | 0 | 4 |
| 074 sin letras en compuesto | 7 | 3 | 1 | 0 |
| 006.074f exacto | 9 | 3 | 4 | 0 |
| Resto con 074f exacto como componente | 10 | 6 | 0 | 0 |
| Otras letras en 074 | 26 | 2 | 0 | 0 |
| Familia 037 sin 074 | 11 | 1 | 0 | 0 |
| Familia 079 sin 074 ni 037 | 17 | 2 | 0 | 2 |

Las columnas pueden solaparse y las frecuencias cuentan grupos. *Huaaga* sigue aparte. La fila de otros 074f incluye un grupo mayor con 006 en Bv2 y nueve sin 006. Ninguna de las seis coincidencias con *hua* de esa fila necesita el componente explícito 006. Los códigos corporales pueden incorporar manos.

- De los nueve 006.074f, Cb8, Br9, Bv2 y Bv3 se asocian a *huaga*. Cb5, Br8 y Bv8 dan *hua*. Br3 y Bv1 quedan sin ninguna de las dos. En Bv1 la estimación es 9,941 frente al W11 de *huaga*. Al retirar Br9 y Bv3 quedan dos con *huaga* y tres con *hua*.
- La señal local de *hua* en Br6 W48 de [B980](bordesHua.md) no se recupera por esta vía. El centro calculado es 50,217. Esa lectura debe conservarse como tentativa.
- Para los cuatro 074 aislados de T hay dos *hue*, un *hipuga* y un *hipu*. El último coincide en W con *hua*. El resultado baja a 2/4 al reducir el margen a medio W o si se restringe a dos W el desvío inicial de las referencias. En RRC la regla principal da 4/7. Las otras tres posiciones son Ca3, Br9 y Bv11.
- 074f exacto en compuesto con la mano tiene 4/9 junto a *huaga* con medio W, 4/9 con uno y 5/9 con uno y medio. Los otros diez compuestos con 074f dan cero para los tres márgenes en la banda principal.

La señal de la forma aislada es compatible con la observación de [Barthel, p. 203 y nota 2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=35). Las tres líneas de los cuatro ejemplos pertenecen a A y E, mientras que las manos 006.074f de dos componentes pertenecen a B y C. Hace falta controlar la tablilla y la ligadura antes de atribuir a los trazos una función lingüística.
