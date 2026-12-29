# Alcance, trazabilidad y reproducción

[Informe](README.md) · [Agenda](agenda.md) · [Registro de las ejecuciones](ejecuciones.json) · [Resultados de los nuevos controles](resultados.json)

## Corte del repositorio

Se fijaron las dos ramas disponibles al comienzo de la auditoría el 29 de diciembre de 2026. Los recuentos excluyen la propia auditoría.

| Rama y revisión | Archivos | Markdown | Programas JS | JSON |
|---|---:|---:|---:|---:|
| [investigacion/baston-y · 895be00](https://github.com/rodrigoioyz/RongoRongo/tree/895be00da0e80c20aa55c817a7fdf2ddb3f716c1) | 1.933 | 704 | 531 | 475 |
| [main · fcf557a](https://github.com/rodrigoioyz/RongoRongo/tree/fcf557a3fb1346bc486b33d495e339794a32f90f) | 1.347 | 488 | 368 | 318 |

La rama de investigación tiene 586 rutas adicionales. En las rutas comunes solo cambia el contenido de `baston/README.md`. Se comprobaron los objetos de Git de los dos árboles completos mediante sus identificadores. Se recuperaron las copias locales idénticas a GitHub y se incorporaron por el conector los archivos que faltaban. No se suman dos veces los 1.346 archivos coincidentes. La única solicitud de cambios encontrada estaba integrada y sin comentarios. No había publicaciones de versión ni etiquetas.

**Límite del examen.** La cobertura íntegra es del inventario, los archivos de las dos versiones, la lectura automatizada, las referencias locales y las comprobaciones descritas aquí. La lectura científica detallada se concentró en las afirmaciones, datos y programas que sostienen las conclusiones. No se revisó cada versión intermedia de cada archivo, cada enlace web externo ni cada surco de los originales. La integridad de una imagen no valida la interpretación del dibujo. Los hallazgos son verificables, sin garantía de que no exista otro error.

## Qué cubre cada registro

[La tabla de 966 registros](rastro.tsv) enlaza conceptualmente tres series diferentes. Una fila puede ser un plan, una corrección, una figura, un ensayo o una síntesis.

| Serie | Total | Referencias y archivos |
|---|---:|---|
| V | 90 | Ninguna tiene en su ficha una fuente con ruta incluida. V61 no enumera fuentes. |
| R | 258 | R001–R020 carecen de ruta para todas sus referencias. R046 tiene cobertura parcial. En 237 están todas las rutas declaradas. En 190 hay al menos un programa JS o Python. |
| B | 618 | Se localizó una mención explícita de cada identificador en Markdown. El localizador prefiere encabezados y fichas cerca del inicio de un informe. Puede ser una referencia secundaria. |

[El inventario original](../datos/inventario.json) contiene 684 nombres y 530 rutas. Los 154 sin ruta son 66 ZIP, 36 JSON, 24 JS, 13 HTML, ocho Markdown, tres PNG y un archivo de cada uno de los tipos TXT, TSV, PDF y JSONL. Un ZIP y su contenido pueden corresponder al mismo trabajo. Esto mide trazabilidad en el repositorio, no pérdida definitiva de 154 investigaciones. El [origen reconstruido](../README.md#uso-del-repositorio) ya estaba declarado.

El historial V/R conserva decisiones y muchos resultados negativos. La serie B se distribuye entre informes, índices y código. Le falta una tabla equivalente que relacione cada afirmación con sus casos de descubrimiento, pruebas posteriores y versiones reemplazadas. [El localizador](rastro.cjs) da un punto de partida. Una ruta o un programa presentes no garantizan reproducción.

## Comprobaciones efectuadas

- En la rama amplia se procesaron los 704 Markdown. Se comprobaron 6.308 referencias locales con ruta captadas por el patrón de enlaces del programa y se encontraron cero destinos ausentes. Se contaron 2.769 menciones externas. No se comprobaron exhaustivamente sus respuestas HTTP ni los fragmentos internos. Tampoco se auditaron los derechos de redistribución.
- Los 475 JSON se pudieron interpretar. Los 531 JS pasaron el análisis sintáctico en Node. Se analizaron seis programas Python y 46 PowerShell sin errores de sintaxis. Se pudieron decodificar las 127 imágenes PNG y diez JPG. Se examinaron los HTML como archivos de texto y datos. La revisión de su presentación no fue una prueba interactiva en todos los navegadores.
- Se ejecutó `node verificar.js` y los 29 programas adicionales llamados `verificar*.js` de Bastón y cotejo. Los 30 terminaron correctamente. Su alcance es desigual. B365 regenera 6/7 análisis y B390 regenera 9/10 con los datos públicos usados. Ambos conservan controles de los restantes archivos. Para completar esas dos regeneraciones se necesita la copia de [R198](../serie022/plan.md). La muestra de texto completa no está publicada en el repositorio.
- Los 146 programas de `cotejo` que tienen un JSON homónimo se ejecutaron también directamente con `--verificar`. Los 146 devolvieron éxito. Muchos ya se ejecutan dentro de los 29 anteriores. Los totales no son experimentos independientes. Los programas que comparan números conservados no equivalen a una nueva extracción de fotografías o impresos.
- La revisión de R021–R045 ejecutó los 25 programas de la carpeta de experimentos. En R027 y R032–R045 la salida completa coincidió con el objeto incorporado al HTML. Otros informes seleccionan o reordenan campos. La diferencia de formato por sí sola no se clasificó como fallo.
- Los nueve [controles de auditoría](comprobar.cjs) ensayan defectos o decisiones específicas sin sustituir el material histórico. Se conservaron [los resultados](resultados.json) y [el acta de la batería histórica](ejecuciones.json). El acta consigna nombres, argumentos por carpeta, código de salida y resumen. En `cotejos`, cada archivo se ejecuta como `node cotejo/ARCHIVO.js DATOS --verificar`.

## Cómo repetirlo

Usar la rama de investigación que contiene esta carpeta. Las pruebas se hicieron con Node 24.14.0 y Python 3.11. Para los controles nuevos basta la biblioteca estándar. Sin datos externos se verifican ocho.

```sh
node auditoria/comprobar.cjs python --verificar
```

Para el noveno, colocar [tablets.json de rongopy, revisión f7f6e80](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) en `cotejo/tablets.json`. El programa [base.js](../cotejo/base.js) comprueba la huella de la entrada normalizada.

```sh
node auditoria/comprobar.cjs python --con-t --verificar
node auditoria/controlBarras.cjs --detalle
```

Si el ejecutable se llama `python3`, usar ese nombre en vez de `python`. Para examinar el inventario anterior a la auditoría, situar solamente el programa `rastro.cjs` en la subcarpeta `auditoria` de la revisión 895be00. La opción `--tabla` envía el registro tabulado a la salida estándar. El programa enumera los directorios originales, por lo que conviene usar una copia limpia sin insumos sueltos ni salidas de otras ejecuciones. En una revisión posterior, los números de línea o enlaces pueden variar.

```sh
node auditoria/rastro.cjs
node auditoria/rastro.cjs --tabla
```

Para repetir la batería histórica hay que seguir las instrucciones [del Bastón](../baston/README.md) y [de cotejo](../cotejo/README.md#reproducir-los-diez-controles). Entre los insumos externos están [I.csv e I_stanzas.txt](https://github.com/jgregoriods/santiago-staff/tree/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data), el [calco de I](https://commons.wikimedia.org/wiki/File:Barthel_I.png) y las tablas fijadas en el cotejo de la investigación de rochal. Se mantuvieron fuera del repositorio. Las pruebas de sensibilidad se leen como comparaciones descriptivas. No se les atribuye una tasa de descubrimiento ni una probabilidad de traducción correcta.
