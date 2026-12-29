# ¿Vuelven los mismos dos individuos en el orden del relato histórico?

**B151 · 27 de diciembre de 2026** · [Control positivo y condiciones](dosRelatos.md) · [Programa](dosEpisodios.js) · [Ventanas y posiciones](dosEpisodios.json)

El texto 03 permite seguir dos personas presentadas en dos nacimientos y luego reconocidas por sus nombres en dos intervenciones sobre el cordón. Usamos el esquema de identidad del relato, sin traducir ningún signo. Se contrastaron los dos sentidos de retorno permitiendo cambiar el nombre de puesto entre Y y Z. No se exigió que se mantuviera el título.

| Entradas entre las dos parejas | Ventanas admisibles | Primeros dos X.076 iguales | Retorno en el mismo orden | Retorno en orden inverso |
|---|---:|---:|---:|---:|
| Ninguna | 31 | 0 | 0 | 0 |
| Una | 16 | 0 | 0 | 0 |
| Dos | 7 | 0 | 0 | 0 |

Con letras y por números los resultados coinciden. Las ventanas se solapan. Los tamaños sumados no son el número de episodios independientes. En la verificación del programa las etiquetas personales anónimas del control positivo recuperan el sentido esperado sin exigir que ambos puestos conserven su orden.

**Hay dos límites diferentes.** Al exigir que un mismo grupo íntegro exprese el nacimiento en ambas presentaciones, no queda ninguna ventana apta para examinar el cambio de acción. Por tanto, esa parte de la prueba carece de oportunidad. Al dejar libre todo X y pedir solo dos identidades de Y o Z que reaparezcan, sí hay ventanas. Ninguna cumple el patrón, incluso antes de exigir que cada identificador esté ausente de las dos entradas del otro.

El resultado acota una reproducción muy específica del episodio con dos identificadores escritos de manera estable y sin interrupciones. No excluye nacimientos aislados, alusiones abreviadas, nombres de varios grupos, variación de grafía ni una lista de otro tipo. El relato de Métraux no se presentó como recitación del Bastón.

`node baston/dosEpisodios.js I.csv --verificar`

## Contraste independiente que sigue

Una hipótesis publicada sí ofrece tres referentes identificables en un lugar propuesto. La [discusión del ejemplo atribuido a Fischer](https://www.academia.edu/42109904/Weitenberg_Mem_Vol) distingue aves, pez y sol. Comprobar la grafía de la cadena propuesta 606.076 – 700 – 008 en I.csv y en las dos matrices, incluyendo 008 como componente de un grupo mayor y la continuación hasta el siguiente inicio. Conservar el código efectivamente leído si difiere. Localizar fuera de I los paralelos del ejemplo **con o sin** 076, atendiendo a las familias de copias. Distinguir qué enlace corresponde a 076 en la propia hipótesis y qué expresión de nacimiento se suple. No intentar recuperar una lectura modificando los tres códigos después de observar sus frecuencias.
