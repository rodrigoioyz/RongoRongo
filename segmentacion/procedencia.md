# B632 · Los 88 extremos con marca corresponden a 63 barras distintas

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

La [tabla de procedencia de I](procedencia.tsv) enlaza los **1.649 grupos** de I.csv con la selección del modelo y con las dos funciones que puede cumplir cada límite en los 218 tríos. El resultado cambia la cuenta de testimonios que pueden sostener una inferencia.

- Hay 48 tríos con marca inicial y 40 con marca final. Son 88 usos de un borde marcado.
- **25 de las mismas barras** cierran un trío y abren el siguiente. En total se usan 63 marcas distintas de las 96 comunes. De las 63, 58 entran en la predicción principal.
- Los nueve tríos con ambas marcas reúnen 18 usos de 16 barras distintas. I10#99, I10#103 e I10#107 son tres unidades consecutivas. Comparten los dos límites intermedios.
- Contando también extremos sin marca o no evaluables hay 436 usos de 321 posiciones de referencia, incluida una de inicio de línea. De estas, 115 se reutilizan y 114 de las reutilizadas son elegibles. Las 413 apariciones evaluables corresponden a los 299 lugares de [B624](trios.md).

El número de tríos con marcas no ha cambiado. Sumar sus dos extremos como pruebas independientes sí inflaría la evidencia. En una partición futura, dos tríos enlazados por el mismo borde deben quedar juntos. Reservar líneas enteras en B621 ya impide repartir esa misma barra entre entrenamiento y prueba.

## Cómo consultar la tabla

Cada fila describe un grupo del Bastón y, salvo el inicio de línea, la posición inmediatamente anterior. **ref** es línea y ordinal del campo original desde uno, contando campos de barra. **ordenSinBarras** enumera los grupos de esa línea. **originalCSV** conserva letras, dudas y el caso de barra unida. **grupo** separa esa marca. **componentesVisibles** enumera componentes sin 076 para diagnóstico y no sustituye la grafía original. **legibleCSV** se refiere solo al grupo derecho.

**izq** indica el campo izquierdo. **marcaCSV** y **campoMarca** identifican la barra registrada. **acuerdo**, **barraImpresa** y **flancosImpresos** enlazan con [B70](../baston/conciliarBarras.md). Los sitios disputados se explican en [B620](poblacion.md). **seleccion** cuenta por qué se incluye u omite el sitio. Solo las filas incluidas llevan predictores L y R, puntuación y cuota. Las últimas dos columnas contienen las referencias iniciales de los tríos que comparten el borde.

Las posiciones son textuales. No se inventaron equivalencias milimétricas con la pieza ni con el calco. Esta primera tabla de procedencia cubre I y los experimentos de segmentación. No cubre todavía todo el corpus ni señala en qué momento histórico se formuló por primera vez cada lectura.

[Generador](procedencia.cjs) · [Datos de entrada](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) · [Registro de tríos](trios.json)
