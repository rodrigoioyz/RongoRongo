# Cuándo coinciden los vecinos de 090f y 095f

**B194–B195 · 28 de diciembre de 2026** · [Plan y observaciones iniciales](planFlancos.md) · [Programa](flancos.js) · [Todos los casos con posición](flancos.json)

## B194 · El contorno en el Bastón

De 40 formas autónomas de las dos familias en I, hay 35 de 090 sin letra, tres de 090f y dos de 095f. Para evitar atravesar un extremo, una barra o una laguna se exige un vecino legible de cada lado. Quedan **29 centros**. En ninguno de los tres centros con f hay una f en los vecinos. Dos de los 26 centros lisos sí la tienen, en I2#20 e I5#100.

| Lugar | Izquierda | Centro | Derecha |
|---|---|---|---|
| I7#21 | 044 | 095f | 240.076 |
| I7#40 | 069.076 | 095f | 001V.076 |
| I8#114 | 024.076 | 090f | 050 |
| I11#123 | 092f.076 | 090f | Final de línea |
| I12#31 | 530 | 090f | Barra |

I11 recuerda por qué interesa registrar las exclusiones. Ahí sí hay dos f consecutivas y falta el flanco derecho. En I12 se ve una barra. No se postula que al centro con f le corresponda un entorno siempre liso. Lo que falla es la necesidad de un vecino con f para explicarlo. Los dos 095f pertenecen a una sola línea. Esta comparación no decide qué papel tiene la letra en el lenguaje.

## B195 · Dos grupos iguales a los lados

Se apartan Aa2, Ab5, Ab6, Bv3 y Cb4. De los 67 centros legibles fuera de I quedan 55 con dos vecinos legibles y 47 cuando ninguno de los vecinos contiene el número central. Esta última restricción elimina, por ejemplo, las parejas de 095f de Bv6 y Rb6. Se distingue la presencia de f incluso si hay otra letra, como en 090af. Una forma sin f puede llevar otra letra.

| Grupos idénticos a ambos lados / centros elegibles | 090 con f | 090 sin f | 095 con f | 095 sin f |
|---|---:|---:|---:|---:|
| Todo salvo I | 5/9 | 0/15 | 1/6 | 1/17 |
| Solo H, P y Q | 4/7 | 0/9 | 0/3 | 0/4 |
| Sin I, H, P ni Q | 1/2 | 0/6 | 1/3 | 1/13 |
| Solo I | 0/1 | 0/19 | 0/2 | Sin casos |

| Lugar de la transcripción | Grupo anterior | Centro | Grupo posterior |
|---|---|---|---|
| Qr6#12 | 385 | 090f | 385 |
| Pr6#10 | 382a | 090af | 382a |
| Hr10#45 | 700f | 090fj | 700f |
| Qv1#29 | 710f | 090fj | 710f |
| Ev7#34 | 092 | 090f | 092 |
| Br7#34 | 008 | 095f | 008 |
| Br9#15 | 066 | 095x | 066 |

La igualdad también se midió borrando las letras y se obtuvieron los mismos siete lugares. Fuera de HPQ y de I, **Gv3#10** contradice la regla de que los flancos de todo 090f deban coincidir. Tiene 044f a la izquierda y 430.076 a la derecha. Br9 muestra que la figura central de este tipo de marco tampoco necesita llevar f. En las demás bases fuera de esas cuatro piezas hay 11/168 flanqueadas así con f y 179/2504 sin ella. El archivo de salida separa otras letras y las 27 bases con las dos posibilidades.

**Qué queda de los cinco casos de 090 con f.** Cuatro están en el conjunto de textos paralelos, con dos parejas candidatas a representar solo dos pasajes. El único ejemplo exterior elegible que da positivo es precisamente el de Keiti que motivó la pregunta. Los cinco aciertos no son cinco confirmaciones independientes. Tampoco es una prueba de que *hakaua* exprese repetición. Al reincorporar solo para inspección las cuatro posiciones de la voz sobre 090 de [B172](dosHakaua.md), en Aa2 el archivo registra dos 090j, en Ab5 y Cb4 registra 090. Ninguna forma lleva f.

## Cómo repetirlo

Descargar [I.csv de De Souza](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) y [tablets.json de Rongopy](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Desde la raíz ejecutar `node baston/flancos.js I.csv tablets.json --verificar`. Se comprueban las dos huellas normalizando CRLF y retirando blancos finales. Las 244 líneas proceden de 14 objetos. No se ejecuta código externo. Se numeran los campos desde 1 en el orden de cada archivo. Se separa una barra unida sin cambiar el índice del campo. La numeración de Ev7 se invierte al cotejar con la voz. En otras líneas un campo de laguna puede corresponder a más de un grupo de otra edición.

Se retira el asterisco final de línea. Solo se aceptan números positivos distintos de 999 con letras opcionales, ligados mediante punto o dos puntos. Se conservan esos operadores y se uniforman los ceros iniciales. El centro ha de ser un único signo. En el JSON, cada vector de seis recuentos da total, dos vecinos legibles, presencia del número central en un vecino, f en algún vecino, igualdad literal e igualdad sin letras. Las últimas dos columnas siempre exigen dos flancos legibles. Las tablas de control contienen pares de aciertos y total, primero con la letra y después sin ella.
