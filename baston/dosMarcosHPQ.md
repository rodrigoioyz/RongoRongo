# Dos marcos de 090f en H, P y Q y una discrepancia en H

**B196 · 28 de diciembre de 2026** · [Pregunta](planFlancos.md) · [Recuento de partida](flancos.md) · [Programa](dosMarcosHPQ.js) · [Coincidencias e inventario](dosMarcosHPQ.json)

Las cuatro apariciones de [B195](flancos.md) en H, P y Q se reducen a **dos pasajes** al comparar las secuencias que las rodean. No se debe multiplicar la evidencia por el número de soportes. En el primero cambia incluso la manera de catalogar el centro.

## Línea 6 · Localizar el sitio con el centro tapado

Una vez visto el pasaje se buscó 431 – 200 – 276 cinco, cuatro y tres grupos antes de un centro libre. Sin exigir ni el número del centro ni la igualdad de los flancos, se recuperan únicamente estas tres posiciones en cada matriz. Los dos grupos previos al centro también se dejan libres. Se respetan los límites de línea.

| Objeto | D1 | D2 | Flancos y centro en [Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) |
|---|---|---|---|
| H | Hr6 G43, 095.059 | Ha6 G42, 059.095 | 385 – **095j:059fx** – 385 |
| P | Pr6 G10, 090 | Pa6 G10, 090 | 382a – **090af** – 382a |
| Q | Qr6 G12, 090 | Qa6 G12, 090 | 385 – **090f** – 385 |

En la [tabla de Barthel, p. 62, terna que empieza con 8 y 1.8 en H](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=72), la fila Hr6 trae **385 – V90f – 385** y la de Qr6 contiene 90f. No se rellena el blanco de P. El mismo lugar de H que en una transcripción lleva 095 ligado a 059 en el impreso se cataloga dentro de 090. La f está escrita sobre **059** en el código compuesto. No se puede convertir esta ligadura en un 095f autónomo. Las matrices invierten el orden de los componentes, lo que tampoco acredita dos órdenes pronunciados.

Como control interno, 214 – 002 – 203 – 027 – hueco – 545, sin letras, solo recupera tres lugares por matriz. En ellos las tres piezas coinciden en 090. Son Hr6 G62, Pr6 G29 y Qr6 G30 en D1, Ha6 G61, Pa6 G29 y Qa6 G30 en D2. La transcripción de H tiene 090j. La diferencia anterior no se extiende a todo el renglón.

## Otra sección · El número cambia en cuatro puestos

La búsqueda de 020 – X – 020 – X – 001 – X – hueco – X – 020 obliga a que las cuatro X sean iguales dentro de la pieza, sin indicar su valor ni el del centro. Da solo estos dos resultados en cada matriz.

| D1 / D2 | Cuatro veces X | Centro |
|---|---|---|
| Hr10 / Ha10 G45 | 700f | 090fj |
| Qv1 / Qb1 G29 | 710f | 090fj |

Aquí se conserva un centro con las mismas letras mientras los cuatro acompañantes cambian juntos de base. No hay coincidencia exacta adicional en P. La búsqueda no descarta versiones parciales o dañadas. La matriz no distingue los sufijos, que se recuperan del JSON literal.

## Consecuencia

Los dos pasajes son controles de localización elegidos después de ver los datos. H y Q difieren en el primer centro según Rongopy y se aproximan según Barthel. No se añade un segundo intercambio independiente de 090 y 095 al [candidato de la línea 5](continuacionHPQ.md). Una comprobación gráfica de Hr6 debe distinguir si se observan **dos cuerpos articulados** o un solo cuerpo con pequeños trazos. Interesan los dos 385 para identificar el lugar. Ninguna de estas tres tablillas tiene recitado en las 83 líneas del proyecto.

Reproducir desde la raíz con `node baston/dosMarcosHPQ.js tablets.json --verificar` y el [archivo usado en B195](flancos.md#cómo-repetirlo). El inventario adicional de centros entre grupos simples iguales incluye a propósito los casos con el mismo número a los lados, los compuestos centrales y las líneas retiradas del recuento principal. La lectura de la tabla impresa se controla por separado.
