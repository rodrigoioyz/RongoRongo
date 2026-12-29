# B619 · Cómo buscar las barras sin mirar 076

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md)

¿Puede anticiparse dónde hay barra en el Bastón de Santiago usando únicamente las identidades de los signos que quedan al borrar las marcas y 076? La respuesta se referirá a marcas registradas. La hipótesis de que una barra corresponda a una frase queda fuera del objetivo.

Se registra el diseño antes de calcular las predicciones. Ya se conocen las 96 coincidencias de [B70](../baston/conciliarBarras.md), las diferencias entre secciones, los controles anteriores y los tamaños de los subconjuntos. El corpus es conocido. Se reservarán líneas para la estimación, sin pretender que los originales sean inéditos. [B74](../baston/pasajeI.md) examinó alineaciones y [B99](../baston/fronteras513.md) partió de cortes propuestos por 076. Aquí se parte de **todos los espacios entre grupos del mismo renglón**.

## Población

- Usar el [I.csv de Gregorio de Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) sin convertirlo a estrofas. Comprobar su huella. Separar la barra unida en I5. No cruzar líneas ni cortar por 076. Excluir los dos lados de los campos dudosos I7 n.º 112 e I8 n.º 80 y el sitio controvertido de I10 n.º 114. No convertir una laguna en ausencia de marca.
- Una respuesta positiva exige acuerdo de [los dos registros](../baston/conciliarBarras.json). Una respuesta negativa significa que no se registró barra en el espacio evaluado. Conservar todas las exclusiones. En el análisis principal los dos grupos han de carecer de interrogación, exclamación, paréntesis y 000. Borrar todos los componentes 076, incluidas variantes. Si queda vacío un flanco, omitir el espacio, sin sustituir el hueco por otro símbolo.
- Usar solo el **último componente que queda a la izquierda** y el **primero a la derecha**, sin letras. El estimador no recibe renglón, ordinal, extensión del grupo, puntuación, separación física, forma de la barra, indicios de supresión, otros cortes ni recitados. El renglón solo determina las particiones y la evaluación. No expandir 128 ni las formas elevadas según tablas secundarias.

## Una prueba principal

Para cada línea entrenar con las otras trece. En el entrenamiento, sea r la proporción de barras. Para cada lado y cada número con n ejemplos y b marcas, estimar p = (b + 8r)/(n + 8). La puntuación es la suma de log(p/(1−p)) de los dos lados menos dos veces log(r/(1−r)). Un número no visto aporta cero. El ocho es una decisión de regularización fijada sin buscar un óptimo. Los dos lados son predictores y no se presupone independencia lingüística.

La medida principal será la media simple por línea de la fracción de parejas barra/sin barra en que la barra puntúa más alto (AUC). Un empate suma medio punto. Una línea sin las dos clases no entra en esa media. También informar cuántas barras se recuperan al revisar el 10 % superior de cada línea, redondeando el cupo hacia arriba y repartiendo el crédito si empatan. Incluir la línea sin marcas en el coste de revisión.

Se realizarán 4.999 réplicas de referencia con semilla 619. Desplazar circularmente las etiquetas de manera independiente dentro de cada lista ordenada de sitios elegibles por renglón y volver a entrenar todo. Conservar cantidades y patrón cíclico de marcas en esas listas. Publicar (1 + réplicas iguales o mejores)/5.000. Una AUC por encima de 0,5 con cola de referencia ≤ 0,05 contará como señal interna según este control. La rotación es un supuesto de comparación y no un mecanismo de escritura.

## Pruebas secundarias sin elegir ganador

1. Separar izquierda y derecha. Comparar con la rareza de la transición sin etiquetas (menos logaritmo de la razón entre frecuencia condicional suavizada y frecuencia marginal derecha, con ocho observaciones de peso y valor cero si falta un flanco en entrenamiento).
2. Transferir entre las dos secciones de [B256–B257](../baston/seccion087.md), I11 a I6 y el resto en orden del archivo, en ambas direcciones. Conservar los parámetros. Repetir por línea sin pares exactos ya presentes en el entrenamiento, con variantes literales y sin vecinos 128, 021h o 022h.
3. Borrar además los límites editoriales de grupo. En secuencias legibles considerar todos los intervalos entre componentes restantes, incluidos los interiores. Mantener las dudas como interrupciones. Si al suprimir un grupo de solo 076 confluyen varios intervalos, preguntar si el conjunto contiene una marca y declarar cuántos se fusionan. No confundir esta unidad con la principal.
4. Solo después de congelar las predicciones, evaluar dentro de los casos con 076 en el grupo derecho y dentro de los demás. Preguntar si se distingue barra aun compartiendo el rasgo que originalmente motivó la regla. Revisar las contradicciones literales y los tríos de la auditoría sin reclasificar sus límites.
5. Gv y T solo podrán puntuar como evaluación externa si la existencia de sus marcas se documenta sin inferirlas a partir de 076. De lo contrario quedarán como material de comparación de estructuras. Una predicción sobre datos existentes se distinguirá de una validación física futura.

Se publicarán los fallos además de los aciertos. Ningún resultado autoriza por sí solo a identificar frases, títulos, nacimientos ni sonidos.
