# Dos alternancias 087 y 088 y el control de la derecha

**B244–B246 · 28 de diciembre de 2026** · [Protocolo](planDosOchenta.md) · [Programa](ocultar087.js) · [Competidores, posiciones y resultados](ocultar087.json)

## B244 · La elección coincide dos veces en H, P y Q

Se oculta el grupo entero de cada 087 y 088, incluido el segundo componente si lo hay. Se ignora además el vecino izquierdo. Se busca el comienzo de la continuación por grupos completos en todos los renglones de la matriz, sin cruzar de línea. Para impedir que un 087 atraiga otro 087 por definición se permite cualquier grupo en el hueco.

| Pasaje y centro D1 | H | P | Q |
|---|---|---|---|
| Primer pasaje | Hr6 #56, 087 | Pr6 #23, **088** | Qr6 #24, 087 |
| Segundo pasaje | Hv2 #21, 087.062 | Pv4 #33, **088.062** | Qv5 #4, 087.062 |

1. **430 – 214 – 002 – 203 – 027 – 090 – 545** devuelve exclusivamente las tres posiciones de la primera fila. Incluso solo 430 – 214 devuelve esas tres y ninguna más. A la izquierda hay 004.064 en H y Q, 010.064 en P. Se conservan los dos primeros números de la continuación, pero la forma exacta del vecino previo cambia junto al centro.
2. **200.700.061 – 739 – 040 – 140** devuelve solo P y Q. El quinto grupo ya cambia, 356 frente a 316. En H el primer componente es 205. Al admitir 200 o 205 en ese lugar, la consulta recupera únicamente las tres posiciones de la segunda fila. En el centro se conserva 062. La ampliación usa una diferencia observada en H, por lo que no se cuenta como predicción de esa copia.

Ambas matrices numéricas dan esos resultados. En [Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), Hr6 da 087a. Quienes deseen inspeccionar las figuras pueden comparar [H](https://kohaumotu.org/Rongorongo/H/comp_Hr.html), [P](https://kohaumotu.org/Rongorongo/P/comp_Pr.html) y [Q](https://kohaumotu.org/Rongorongo/Q/comp_Qr.html). La edición sinóptica de [Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) usa blancos y diferencias. Su extracción en texto pierde la alineación de las columnas. El índice remite a 087.062 en Pv4, en desacuerdo con la columna digital P. Se informa la alternancia **en los inventarios digitales**, no se considera verificada como una regla de los tres talladores.

Se observa la misma partición H y Q frente a P en dos contextos de una tradición compartida. Una diferencia de estilo, de copia o de clasificación podría producirla. El resultado limita la confianza en separar 087 de 088 por el número sin estudiar la imagen. No prueba identidad de pronunciación.

## B245 · Comparación exterior con el Bastón y Honolulu

[Horley ya comparó I4 con T5](horleyIT.md). La comprobación complementaria consiste en retirar del buscador los dos códigos intermedios.

| D2 | Inicio | Oculto 1 | Oculto 2 | Grupo adicional | Repetición |
|---|---|---|---|---|---|
| Ia8 #55, I4 | 090.076 | 020.010 | **087** | 529 | 005 – 005 – 005 |
| Tb7 #8, T5 | 090.076 | 010.002 | **088** | ninguno | 005 – 005 |

Al exigir 090.076, dos grupos legibles libres y por lo menos dos 005 seguidos, sin interpolación, solo queda T. Si se admite un grupo intermedio adicional aparecen exactamente T e I. Es igual si se exige 529 para ese campo adicional. Exigir tres 005 seguidos deja únicamente I. D1 carece de T. El programa también conserva el control con un solo 005 y la variante en que se restringe el primer grupo oculto a las dos formas conocidas. Véanse [la fotografía de T5](fotosNoventa.md) y [el texto de T5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90).

Este caso confirma una correspondencia de posición fuera de H, P y Q. En el Bastón ese 087 está en el **tercer puesto** tras contar el comienzo como primero. No se puede transferir sin más a los 087 que están en segundo puesto tras 021:090.076. Hay un cambio adyacente y una diferencia de longitud.

## B246 · ¿El final siguiente exige 087?

En cada uno de I4, I5 e I6 se retira el renglón completo. En el resto se buscan los precedentes de la continuación observada después de 087. Solo se puntúan los precedentes legibles y enteros. Es una prueba de transferencia por vecino, no una alineación de palabras.

| Continuación | Otros precedentes en D1 | Otros en D2 | 087 o 088 entre ellos |
|---|---:|---:|---:|
| 291 de I4 | 8 | 9 | 0 |
| 224 de I5 | 6 | No aplicable | 0 en D1 |
| 224.222 de I5 | No aplicable | 0 | Sin contraste en D2 |
| 755 de I6 | 52 | 57 | 0 |

Al comparar solo la primera base del grupo siguiente se obtienen 9, 7 y 57 oportunidades en D1 y 10, 7 y 61 en D2, también sin 087 ni 088 como precedente autónomo. Con dos grupos completos de la derecha no queda ningún precedente utilizable. No se deben sumar las versiones ni considerar el conjunto vacío un fracaso predictivo.

**Consecuencia.** La asociación es asimétrica. En los tres casos del Bastón 087 conserva un vínculo local con el inicio de la izquierda, mientras que el grupo de la derecha cambia y se encuentra en otros lugares sin 087. Se puede plantear que 087 forme parte de una fórmula inicial reutilizada. No se ha establecido que sea verbo, preposición o marcador de una relación semántica.

Desde la raíz, `node baston/ocultar087.js I.csv tablets.json --verificar`. Los campos de las matrices se cuentan desde uno. El control de la derecha deja fuera cada línea completa solo en B246. En B244 también se buscan competidores en la misma línea, excluyendo únicamente el lugar consultado.
