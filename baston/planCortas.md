# Reconstruir las fronteras entre entradas cortas del Bastón

**B98 · 27 de diciembre de 2026** · [Problema de identificación en B72](concordarEntradas.md) · [Distinción gráfica en B70](conciliarBarras.md)

Un informe anterior da 513 entradas, 499 límites interiores, 88 barras, 3 entradas de menos de tres grupos con barra, 67 sin ella y 70 tríos con barra. Menciona 50 entradas de dos grupos con una sola barra al final y una comprobación visual en 25 lugares. No se dispone de los identificadores completos de esa muestra en el informe. La coincidencia del número 88 por sí sola resultó insuficiente en B72.

## Primer indicio y comprobaciones pendientes

En [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) he encontrado **513** campos con un código de tres dígitos seguido por 076 dentro del mismo campo. Esta lectura provisional incluye formas con interrogantes, adiciones entre paréntesis, otros componentes después de 076 y el propio 076 como base. Se fijó conociendo el total. No certifica aún la segmentación.

1. Separar la barra unida 999.440.076 sin cambiar su dirección de campo. No cruzar líneas. Enumerar los intervalos entre dos comienzos así definidos. Medir la longitud desde el primero incluido hasta el siguiente excluido, descontando barras. Distinguir la barra situada justo antes del segundo inicio de una barra intercalada en el intervalo. Conservar las entradas de fin de línea aparte.
2. Comparar **todos** los totales anteriores, la excepción I5 campos 58–60, la cantidad por revisar en I3–I6 y los diez lugares atribuidos a I8. No ajustar reglas por línea ni elegir una barra particular para igualar un total. Publicar cualquier diferencia. No dar por revisado ninguno de los lugares sin una identificación precisa.
3. Preguntar si el contraste se conserva cuando se consideran solo los intervalos con extremos inequívocos de [B85](limitesPares.md) e interiores sin componentes dudosos, lagunas ni 076. Probar por separado las marcas comunes a B70. Para que un dato dudoso no produzca artificialmente una entrada larga, descartar intervalos con un comienzo dudoso en vez de saltarlo para juntar dos entradas.
4. Contar por separado longitud uno y longitud dos. Una casilla única puede representar dos inicios vecinos o una segmentación discutible. Identificar a qué longitud se debe el contraste. Si hay suficiente información, calcular el contraste exacto unilateral condicionado a los totales por renglón. Es una auditoría exploratoria de sensibilidad y no una repetición de los ocho rasgos del análisis anterior.

No se usarán los resultados del recitado, nombres de personas ni lecturas de los signos para fijar la segmentación. No se incorpora a esta revisión una supuesta verificación independiente de los surcos a partir del solo informe narrativo.