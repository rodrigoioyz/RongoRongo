# B814 · Tres 004 de Tahua situados por la cuenta de Kokore

31 de diciembre de 2026 · [Duda de posición](voz450.md) · [Programa](anclaKokore.cjs) · [Búsqueda](buscarKokore.tsv) · [Ajustes](anclaKokore.tsv) · [Nueve posiciones](tramoKokore.tsv)

**Las dos transcripciones sitúan el 004 posterior al ave en un segmento con henua cuando se cuenta hacia atrás desde los dos crecientes.** Los dos 004 siguientes, en la misma línea, caen en segmentos con *hokohuki*. Este cambio en una distancia de siete grupos es el límite principal de una lectura uniforme de 004 basada en Metoro.

### Elegir la posición sin puntuar las palabras discutidas

Se buscan dos grupos 040 aislados con exactamente un grupo intermedio en todas las líneas con recitación. Se busca en paralelo la palabra *kokore* en dos segmentos de la misma línea también separados por uno. Para elegir el punto no se usan 004, 050, 074, *manu*, *hua*, *henua* ni *hokohuki*. El contraste se decidió después de leer la continuación, así que no es una prueba ciega.

En siete líneas de A, B, C y E hay pares de 040 con esa separación. En Bv2 solo hay un segmento con *kokore*. **Solo Ab7** permite superponer las dos parejas. En [Tahua VII, manuscrito p. 184](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=17) se distinguen la primera y la segunda mención por *tahi* y *rua*. En RRC la secuencia está en [Av7-017](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-017.png), [Av7-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-018.png), [Av7-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-019.png) y [Av7-020](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-020.png). No se cuenta una luna por cada 040 de otras líneas.

### Conservar el mismo paso local

Al fijar los dos 040 en los segmentos 17 y 19 se obtiene un desplazamiento de +1 en D1 y de cero en D2. Se extiende ese ajuste sin interrupción hasta cinco grupos antes del primer creciente. Esta es una hipótesis de correspondencia local de un grupo por segmento.

| Posición desde el primer 040 | Grupo en D1 / D2 | Segmento oral | Palabras de interés |
|---:|---|---:|---|
| −5 | 606.74 | 12 | manu, hua |
| −4 | **4** | 13 | **o tona henua** |
| −3 | 600 | 14 | manu |
| −2 | 4.74 / 84.74 | 15 | hua |
| −1 | 450.74 | 16 | sin hua |
| 0 | 40 | 17 | tahi kokore |
| 1 | **4** | 18 | **ma te hokohuki** |
| 2 | 40 | 19 | rua kokore |
| 3 | **4** | 20 | **ma te hokohuki** |

Que también aparezca *manu* ante la segunda ave [Av7-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-014.png) favorece el ajuste local. En [Av7-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av7-015.png) RRC escribe 6.74, un tercer análisis del grupo discutido. El 450.74 de la matriz tampoco recibe *hua*, por lo que la regla 074 igual a *hua* encuentra una dificultad dentro del propio pasaje. El ajuste es más informativo para situar la recitación que para aislar el sonido de cada glifo.

Hay una predicción comprobable en las otras líneas. Si *hokohuki* es una respuesta recurrente a dos 004 alternos, deberían encontrarse dos segmentos con esa palabra y uno intermedio cerca de otros pares 004 — X — 004. El intervalo, los bordes y las piezas que no cumplen deben contarse antes de extender esa asociación.

Ejecutar `node brechas/anclaKokore.cjs cotejo --verificar`. Se utilizan las mismas correcciones que en B813 y se incluyen C y E. El código oral 260 es *kokore*, el 176 es *hokohuki*. La columna proporcional conserva el resultado que se habría obtenido usando la longitud total de la línea.
