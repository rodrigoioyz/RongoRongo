# B728 · Qué parte de la tabla digital P/Q coincide con T

30 de diciembre de 2026 · [La inversión de siglas en B727](petersburgo.md) · [29 líneas](garshin_lineas.tsv) · [120 fragmentos](garshin_tramos.tsv) · [Verificador](garshin.cjs)

**La transcripción ofrecida en la página de Garshin mezcla partes de dos líneas bajo el rótulo Qr6.** Esto afecta al uso de la página como fuente de datos. En Pr8, Qr8 y Qv4, que intervienen en el estudio de la fórmula, las transcripciones web y T coinciden íntegramente al retirar espacios. La coincidencia no proporciona una nueva observación de la madera.

## Material y alcance

Se cotejó el texto numérico que acompaña a las imágenes de [Garshin, comparación de P y Q](https://garshin.ru/linguistics/scripts/rongo/corpus/p-q-comparison.htm) con la versión [f7f6e80 de tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), entrada T de [B710](../signo028/metodo.md). Se contrastó también la zona de Qr5 y Qr6 en la [dirección con www](https://www.garshin.ru/linguistics/scripts/rongo/corpus/p-q-comparison.htm), que ofrece la misma distribución. Las dos direcciones remiten a la misma publicación.

Se conservaron los 120 rótulos de fragmento, incluidos cuatro sin cadena numérica. Se concatenaron los fragmentos de cada rótulo de línea en orden, quitando solamente los espacios en blanco de cada fuente, incluidas las tabulaciones. Se conservaron letras, signos de puntuación, dudas y asteriscos. Se compararon las 11 líneas del recto de P y las 18 líneas de Q que figuran en la página. Las 11 del verso de P se usaron únicamente para buscar coincidencias alternativas. Los resultados describen el texto recuperado en la fecha del cotejo. No se transcribieron los dibujos GIF ni se atribuye la discrepancia a su contenido.

| Resultado | Líneas | Detalle |
|---|---:|---|
| Identidad tras retirar blancos | 24 | Incluye Pr8, Qr8 y Qv4 |
| Separador diferente | 2 | Qr4 y Qv2 cambian un punto y coma por dos puntos al pasar de la web a T |
| Marcas iniciales de duda | 1 | Pr11 presenta cinco grupos iniciales con interrogación en la web y uno en T |
| Sin cadena numérica recuperable | 1 | Qr5 conserva cuatro rótulos de imagen |
| Dos procedencias en una línea | 1 | Qr6, detalle abajo |

## La mezcla de Qr5 y Qr6

Se probó cada corte entre fragmentos de una línea discrepante. Para considerar un cruce, ambas partes debían contener números, la primera debía coincidir con el inicio de una sola de las 40 líneas de P y Q y la segunda con el final de otra sola línea distinta.

| Rótulos de la web | Intervalo idéntico en T, desde 1 y sin blancos | Caracteres | Grupos de dígitos |
|---|---|---:|---:|
| Qr6-1 a Qr6-3 | Qr5, 1–232 de 269 | 232 | 60 |
| Qr6-4 | Qr6, 178–204 de 204 | 27 | 4 |

La concatenación deja fuera los últimos nueve grupos numéricos de Qr5 y los primeros 46 de Qr6. Un grupo numérico es una cadena consecutiva de dígitos. Esa cuenta no equivale a signos, palabras ni incisiones. El resultado localiza una discrepancia entre transcripciones, sin determinar quién copió a quién o en qué etapa se produjo.

**Consecuencia para el proyecto.** Mantener la entrada original de T. El contraste de [B704](../signo028/empalme.md) usa Pr8 y Qr8 y queda a salvo de esta mezcla. La similitud entre fuentes exige verificar por separado cualquier lectura propuesta con fotografía, relieve u otra documentación de procedencia conocida.

## Reproducción

Desde la raíz, con Node.js 18 o posterior y la entrada fijada en B710, ejecutar

```sh
node brechas/garshin.cjs DATOS/tablets.json
node brechas/garshin.cjs DATOS/tablets.json copia.tsv
```

La primera orden reconstruye la observación fechada a partir de los intervalos de T y las diferencias explícitas guardadas en [garshin_tramos.tsv](garshin_tramos.tsv). Los intervalos incluyen ambos extremos. «igual» indica que el fragmento coincide con el intervalo de origen indicado, aun si cambia la etiqueta. «punto_y_coma» cambia el primer signo de dos puntos del intervalo. «cuatro_dudas» antepone cuatro veces `?-`. Los cuatro vacíos se conservan como «sin_texto». La reproducción comprueba la tabla de líneas registrada. Por construcción no vuelve a verificar el sitio web.

Para la segunda orden, tomar una nueva copia de la columna de texto de la página, con una fila por fragmento, sin cabecera, en UTF-8. Usar dos columnas separadas por una tabulación, primero el rótulo como `Pr1-1` y luego el texto que le sigue, vacío si falta. Conservar el orden y los marcadores de duda. La orden recalcula el cotejo, indica qué fragmentos han cambiado y devuelve un código distinto de cero ante diferencias. Una página corregida con posterioridad puede dar otro resultado. Las dos vías se probaron con Node.js 24.14.0.

SHA-256 de la entrada T usada `92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c`.
