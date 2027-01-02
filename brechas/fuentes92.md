# B1095 · Dos conjuntos de tradición oral de Rapa Nui

1 de enero de 2027 · [Diseño](plan92.md) · [Control de las matrices](inventario92.tsv)

Se fijaron dos referencias textuales antes de examinar los puntajes. Se usan por separado. Las tablas indican fuente, página impresa, título, número de versos, palabras, núcleos vocálicos y huella de cada entrada normalizada. No se transcriben las letras en el repositorio.

| Referencia | Piezas o fragmentos | Líneas | Líneas distintas | Palabras | Formas distintas | Núcleos vocálicos |
|---|---:|---:|---:|---:|---:|---:|
| [Cantos tradicionales del Mineduc](riu92.tsv) | 5 | 63 | 53 | 394 | 115 | 675 |
| [Cuaderno 2 del Museo Fonck](fonck92.tsv) | 24 | 219 | 212 | 972 | 286 | 1.661 |

Las palabras se cuentan después de separar guiones y normalizar la ortografía. En los cinco cantos hay 379 unidades separadas por espacios antes del tratamiento. Una línea normalizada coincide entre las fuentes. Comparten tres secuencias distintas de cuatro palabras dentro de un verso y ninguna de cinco. No se suman las dos colecciones como si fuesen independientes.

## Referencia principal

- [Programa de tercero básico de 2022](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/adjuntos/recursos/2025-03/articles-287331_programa.pdf), páginas impresas 64 y 65. Tu’u Maheke y Tomo te ’Ariki. Los dos se identifican como cantos antiguos y remiten a He puka re’o Rapa Nui, Riu ‘e he ‘Ori Rapa Nui 3.
- [Programa anterior de tercero](https://peib.mineduc.cl/wp-content/uploads/2016/04/201210041824330.ProgRapaNui-3web.pdf), páginas 34 y 86. Himene o Hotu Matu’a y la rogativa Riu o te ’ua. El primero se coteja con [primero básico](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/newtenberg/614/articles-241991_programa.pdf), página 48. Se cuenta una sola edición.
- [Cuarto básico](https://peib.mineduc.cl/wp-content/uploads/2016/04/prog-4to-Rapa-Nui.pdf), página 131, pieza 7. Ko Tu’u Koihu. Se excluyen el castellano, las indicaciones de interpretación y las versiones repetidas.

Se normalizó la grafía de la nasal velar y se corrigieron confusiones de OCR con apoyo de las ediciones disponibles. Para Riu o te ’ua y Ko Tu’u Koihu se dispuso de la extracción digital. No es una edición crítica. Una sola pieza, Himene o Hotu Matu’a, aporta 289 de los 675 núcleos. La etiqueta de canto tradicional tampoco fecha la composición en la época de las inscripciones.

## Sensibilidad de otra época

[Museo Fonck, Fondo Lorenzo Baeza Vega, Cancionero](https://museofonck.cl/taxonomia_a/2b_taxonomia_cancionero.pdf), Lorenzo Baeza Vega y Adriana Martínez H. de Baeza, 1953–1955. Clasificación y digitalización de Enrique Baeza Martínez. Selección de la parte mecanografiada del cuaderno 2. No se duplican los manuscritos del primero ni se usan las partituras del tercero. Se excluyeron títulos, traducciones, acotaciones, material de ocasión moderna identificable, texto ilegible, duplicados por título y piezas de autor o importación identificables. Se mantuvieron las repeticiones internas.

El prólogo indica influencias de otras islas y del continente. Se conservan tres recitaciones en F53a, F63a y F64a y dos ngaru en F62a y F62b. Esta colección oral heterogénea sirve para medir qué cambia con otra selección. No se presupone que todos sus textos sean antiguos. La transcripción de archivo puede contener errores.

## Límites y normalización

Se trabajó con textos públicos. Se excluyeron los recitados de Metoro y las supuestas lecturas de tablillas de Ure Vaeiko. No se atribuye a esta selección la cobertura de la colección de Campbell. Ninguna entrada en los dos conjuntos aporta sonidos asignados a un número de Barthel.

El análisis usa `g` para ŋ o ng, omite la oclusión glotal y los diacríticos e interpreta cada vocal escrita como núcleo, incluida cada vocal de una secuencia escrita con dos vocales. Conserva límites de verso. Los tokens ajenos al inventario se registran como omitidos. En cada tabla la huella es SHA-256 de las líneas ya normalizadas, una palabra por espacio y un salto LF entre líneas, sin LF final. El algoritmo está en [preparar92.py](preparar92.py).

No se recibió la lista exacta de partículas que se importaba de otro módulo. El programa declara la utilizada aquí. Tampoco están en los nueve miembros de la entrega la tabla original de variantes ni la dependencia de agrupación que la aplicaba. La prueba de variantes se acota a los diez pares del [diseño](plan92.md). Los resultados de mano no se deben confundir con los 599 y 604 tipos de la prueba con relatos.

El motor para este contraste está en [ajuste92.cs](ajuste92.cs). Implementa la puntuación de la prueba difícil con 40 signos y controla por separado los ejemplos simulados con la misma colección y con cantos reservados. El generador de perturbaciones interno es distinto. Las semillas para las referencias, las permutaciones y los ocho inicios se mantienen emparejadas. Se registran resultados en los mismos recorridos a 0, 32, 128 y 1.000 perturbaciones para evaluar estabilidad sin repetir las búsquedas.
