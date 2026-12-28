# ¿Puede la asimetría de 090 deberse a la selección de un signo llamativo?

**B163 · 27 de diciembre de 2026** · [Criterios](planNoventa.md) · [Código](asimetriaNoventa.js) · [Diferencias por línea para todos los grupos](asimetriaNoventa.json)

Se mantiene cada par Y–Z. Dentro de cada línea se invierten **todos** los pares juntos o se dejan intactos. Hay 16.384 configuraciones de las catorce líneas. Se compara el valor absoluto de la diferencia entre las frecuencias en Z y en Y. El control bilateral admite cualquiera de las dos direcciones. En cada configuración se obtiene además la menor probabilidad exacta individual entre todos los tipos de la tabla. La columna global indica la proporción de configuraciones con un mínimo tan bajo como la probabilidad individual observada, o menor. Esto permite considerar la búsqueda entre muchos tipos, con frecuencias distintas, bajo el supuesto de inversión de líneas.

| Muestra | Tipos | Grupo | Y | Z | Líneas con diferencia | p individual | p global |
|---|---:|---|---:|---:|---:|---:|---:|
| 218, literal | 208 | 090 | 0 | 12 | 8 | 0,0078 | 0,0156 |
| 218, numérica | 185 | 090 | 1 | 13 | 7 | 0,0156 | 0,0868 |
| 168, literal | 172 | 090 | 0 | 7 | 6 | 0,0313 | 0,0898 |
| 168, numérica | 152 | 090 | 1 | 7 | 5 | 0,0625 | 0,4049 |
| 218, literal | 208 | 070 | 13 | 4 | 9 | 0,0352 | 0,1731 |
| 168, literal | 172 | 070 | 11 | 3 | 7 | 0,0156 | 0,0195 |

**090 presenta la asimetría más marcada en los 218 con letras.** En ocho líneas hay diferencia y las ocho apuntan a Z. En los 168 cotejados sobresale 070 en sentido contrario. Unir 090f y 090 elimina el desequilibrio de I8 y añade el final de I12 solo en la muestra de 218.

La columna global corresponde a cada inventario por separado. No corrige la elección entre varios análisis ni la exploración de la investigación completa. La inversión por línea presupone simetría del orden bajo la hipótesis de referencia e independencia entre líneas. Un pasaje copiado entre dos líneas podría violar esto. Los signos se eligieron tras ver el corpus. La preferencia observada es descriptiva y no basta para traducir Z como nombre del nacido. El detalle de 090f importa lo suficiente para comprobarlo gráficamente.

`node baston/asimetriaNoventa.js I.csv --verificar`
