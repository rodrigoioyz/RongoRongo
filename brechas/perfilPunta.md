# B895 · Qué distingue el perfil de 004

31 de diciembre de 2026 · [Protocolo](planPerfil.md) · [Programa](perfilPunta.cjs) · [158 calcos](perfilPunta.tsv) · [Medianas](medianasPunta.tsv) · [Clasificación por tablilla reservada](predicePerfil.tsv) · [Marcos orales](vozPerfil.tsv)

**En los 84 calcos de 004 aislado, el extremo superior es más estrecho que el inferior.** Esta diferencia distingue con bastante precisión las categorías de RRC, aun cuando se elija el umbral usando otras tablillas. No demuestra que la figura sirviera para clavar.

| RRC sin sufijos | Calco de ejemplo | N | Superior más estrecho | Mediana superior/inferior | Mediana superior/centro | Mediana inferior/centro |
|---|---|---:|---:|---:|---:|---:|
| 004 | [![Bb9-012](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb9-012.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb9-012.png) | 84 | 84 | 0,555 | 0,758 | 1,360 |
| 022 | [![Er4-006](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Er4-006.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Er4-006.png) | 32 | 20 | 0,904 | 0,607 | 0,678 |
| 045 | [![Ar8-023](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-023.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-023.png) | 16 | 10 | 0,974 | 2,124 | 2,065 |
| 053 | [![Bb8-038](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-038.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-038.png) | 25 | 15 | 0,979 | 0,957 | 0,961 |
| 010 | [![Er1-001](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Er1-001.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Er1-001.png) | 1 | 1 | 0,813 | 0,722 | 0,889 |

El valor de 004 frente al centro muestra **ensancharse abajo y estrecharse arriba**. En 022 ambos extremos tienden a ser estrechos en relación con el centro. El extremo superior de 022 es incluso más estrecho respecto de su centro que el de 004. La asimetría distingue mejor estas siluetas que la afirmación general «tiene punta». El único 010 aislado sin sufijo resulta insuficiente para validar la comparación con 010. Los compuestos de B888 sí incluyen muchos 010.

## Prueba por turnos

Para cada tablilla se usa el punto medio de las medianas de ambas clases en las otras tres. Se clasifica como 004 si el cociente es inferior al umbral, y como 022 en caso contrario. No se incorporan palabras, vecinos ni posición en el recitado.

| Reservada | Umbral | 004 acertados | 022 acertados | Media de tasas |
|---|---:|---:|---:|---:|
| Tahua | 0,737 | 43/44 | 4/4 | 98,9 % |
| Aruku Kurenga | 0,725 | 15/16 | 9/10 | 91,9 % |
| Mamari | 0,735 | 16/19 | 3/4 | 79,6 % |
| Keiti | 0,714 | 4/5 | 14/14 | 90,0 % |

En conjunto 108/116 clasificaciones de catálogo son correctas (93,1 %). La cifra mide la distinción gráfica entre **dos clases ya definidas por su aspecto**. No mide aciertos de lectura. Hay ocho errores. El resultado es sensible a la profundidad de medición. Al centrar las bandas en el 8 % se aciertan 110/116 y al centrarlas en el 20 %, 89/116.

## Medición y límites

Se decodifican los PNG RGBA de [la versión fijada](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data). Se considera tinta una oscuridad de al menos 128/255 después de ponderarla por la opacidad. Dentro de la caja de tinta se promedia la amplitud de las filas de la banda entre 8 % y 16 % desde cada extremo. Una fila vacía cuenta cero. El centro abarca de 45 % a 55 %. Se divide el promedio superior por el inferior y se calcula después la mediana de los cocientes individuales. Se mantienen los dibujos atípicos, como [![Ba1-022](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba1-022.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba1-022.png), cuya interrupción da cero en la banda superior de control centrada en 20 %. Son calcos, sin medidas de profundidad, orientación de la herramienta ni dimensiones de la madera.
