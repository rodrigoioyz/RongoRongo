# R198 · Delimitación de la serie 022 y del corpus de contraste

23 de diciembre de 2026 · [RongoRongo](../README.md) · [Corpus paralelo rapanui](https://rapanui.polycorpora.org/text) · [Textos paralelos de las tablillas](https://kohaumotu.org/blog/rongorongo/parallel-texts/)

## Qué se pone a prueba

La hipótesis recibida es que un pasaje con 022 representa una lista de ocho nombres con una palabra común. Hay tres inferencias distintas que examinar. Primero hay que contar los intervalos realmente cerrados. Después se debe ver en cuántos se repite un elemento y si su posición es constante. Por último se puede evaluar qué listas rapanui seguirían esa pauta. Un elemento compartido no tiene por qué ser una palabra inicial ni un nombre.

El planteamiento parte de una comparación ya conocida y de una inspección de Aa1, Pr5, Hr5–6 y Qr5. También se conocen dos ejemplos de coincidencias engañosas, las capitales en las lecciones de Vives Solar y las anáforas en la descripción de la talla de un moái. Es un estudio exploratorio. No se heredan puntuaciones ni valores p de búsquedas cuyo código y muestras no se pueden reconstruir.

## Decisiones para el cotejo

1. En P, H y Q se usa 015 seguido de 022. En A se usa 022. Se cuentan intervalos cerrados a partir de 554. Se admiten componentes de un grupo compuesto, dejando explícitos los cortes que lo dividen. Un intervalo dañado queda pendiente. Las copias no se suman como invenciones independientes.
2. Separar la presencia literal de 008, la unión provisional de 008 y 081, y las extensiones con 082 o 551. Anotar si el componente aparece al inicio. Comprobar los casos con 061 dentro y fuera del pasaje. No llenar las lagunas con palabras.
3. En los textos orales, la unidad será la palabra ortográfica con su posición original. Se buscarán series de la misma palabra seguidas por palabras diferentes. El criterio principal exige ocho continuaciones distintas. Se compararán también cuatro y cinco, más una prueba de prefijo doble. Recorrer el texto en orden documentado. No invertir la lista para mejorar un resultado.
4. Ampliar los intervalos entre inicios de 2–6 a 2–12 y 2–20 palabras. Prevenir que un salto largo oculte otra mención del mismo prefijo. Nunca cruzar textos ni separadores explícitos. Conservar la división por fila como control adicional. Examinar por separado el manual escolar y las otras cuatro colecciones. Un artículo o una partícula recurrentes no bastan para identificar una lista.
5. Las coincidencias nuevas se inspeccionan en el pasaje y su traducción. Para postular una lectura se necesitaría además un segundo rasgo que explique la variación de las entradas y una predicción en un texto independiente.

## Corpus privado de trabajo

El [Rapa Nui Corpus](https://rapanui.polycorpora.org/) fue compilado por Albert Davletshin, Artem Kozmin y Evgeniya Korovina. El sitio advierte que contiene errores y limita los materiales a fines académicos o educativos. El depósito público conserva la procedencia, las reglas y los recuentos. Los textos y las traducciones permanecen en la copia privada. Se recuperaron las tablas visibles de las cinco colecciones. Los vínculos repetidos entre ediciones se deduplicaron por identificador de página.

| Colección | Textos | Filas importadas |
|---|---:|---:|
| [Vives Solar, 1923](https://rapanui.polycorpora.org/solar) | 5 | 239 |
| [Métraux, 1937](https://rapanui.polycorpora.org/ariki) | 3 | 66 |
| [Métraux, 1940](https://rapanui.polycorpora.org/ethnology) | 6 | 717 |
| [Englert, Tradiciones, 1939](https://rapanui.polycorpora.org/englert1) | 21 | 1031 |
| [Englert, Costumbres, 1939](https://rapanui.polycorpora.org/englert2) | 60 | 994 |
| **Total** | **95** | **3047** |

El CSV en UTF-8 conserva las seis columnas solicitadas y añade la traducción adicional, la fila de la tabla dentro del texto, la URL y la nota editorial. La clave es texto más fila_original. Costumbres 41 repite el número 21. Se conservaron los dos registros. Las 20 traducciones adicionales de Ariki 01 están en ruso. Las líneas 59 a 62 de Tradiciones 13 tenían el rapanui y el español unidos y se separaron manualmente. En Tradiciones 08 la línea 34 continúa la traducción de la 33. Quedan 3032 filas numeradas con contenido en la columna rapanui tras apartar esa continuación, trece separadores y una fila vacía. Se conservan las grafías de la fuente, con espacios normalizados y una protección de hoja de cálculo en Tradiciones 15, línea 67.

La copia de análisis tiene 833127 bytes. SHA-256 del CSV con BOM y finales CRLF, `8a2965ccb925a40499c3bda2400b0d00095cc3b0a1bb9b5578bfa12342e9b0ac`. El sitio se leyó con un aviso de certificado vencido. La huella identifica esta copia y no autentica el origen. El recuento se verificó tras guardar y volver a analizar las diez columnas.
