# R204 · Protocolo para los numerales de Metoro

23 de diciembre de 2026 · [Mamari](README.md) · [Edición de Ca11](lecturaCa.md#ca11) · [Matrices del proyecto](../experimentos/Viento_lluvia.js) · [Clave de C](vozMamari.js)

## Alcance de la réplica

Se recibió un resumen de otra investigación, sin su programa ni los emparejamientos. Excluye Ca10 y Ca11. Informa 25 y 26 aciertos en las 81 líneas restantes, de los cuales 16 y 17 proceden de Mamari y 9 de las otras tablillas en cada edición. Sus medias nulas son 12,7 y 12,5 para el total, 5,9 y 5,8 en C y 6,7 y 6,6 fuera. Las probabilidades comunicadas son 0,0006 y 0,0002 en total, 0,0002 en C y 0,20 fuera en ambas ediciones. Son cifras por verificar. No se especifican el tratamiento de compuestos, el radio, el método de asignación, los desplazamientos ni el tratamiento de grafías separadas.

Este protocolo se escribe tras conocer el resumen y revisar la distribución de índices orales, antes de calcular los cruces nuevos. Se hará una réplica conceptual. No se buscará el umbral que reproduzca la tabla.

## Reglas principales

1. Conservar las 83 líneas en su orden oral de trabajo. Excluir Ca10 y Ca11 del contraste y mostrar ambas solo como ejemplos motivadores. El conjunto externo comprende A, B y E. Las dos matrices comparten voz.
2. Usar *erua* y *etoru* como formas unidas, identificadores orales 345 y 348. Registrar como control las secuencias 7 8 y 7 336 dentro de un segmento. No contar un *rua* aislado como si necesariamente expresara cantidad.
3. Tomar una repetición máxima de **grupos completos idénticos** con longitud exacta dos o tres. Un grupo con 000 interrumpe la racha. No descomponer una triple en dos dobles ni una cuádruple en una triple.
4. Proyectar el punto medio de la racha sobre el eje de segmentos de la misma línea. Si la racha empieza en G de índice i desde cero, mide n y la línea contiene g grupos y w segmentos, el índice predicho desde cero es la parte entera de (i + n/2) × w/g. Aceptar hasta dos segmentos de distancia. Buscar el máximo de parejas en orden, sin reutilizar rachas ni menciones, con cantidad igual. En caso de empate minimizar la suma de distancias.
5. Desplazar la voz de cada línea de forma circular en todos sus desfases posibles, incluido cero. Conservar la proyección, ordenar las posiciones desplazadas y repetir el emparejamiento sin atravesar el borde. Suponer desfases equiprobables e independientes entre líneas. Combinar las distribuciones por convolución. Informar la media y la cola unilateral que iguala o supera el recuento observado. No se usa simulación.
6. Examinar Mamari y el resto por separado. Una cola pequeña en un subconjunto y grande en el otro no implica por sí misma que difieran. Medir también, bajo los mismos desplazamientos, la diferencia de fracciones de menciones emparejadas. Este control prueba una diferencia frente al modelo de desfases, sin modelar tasas iguales no nulas.
7. Distinguir proximidad y cantidad. Dentro de cada línea conservar las posiciones orales de los numerales y permutar las etiquetas dos y tres conservando sus frecuencias. Las líneas sin variación informan sobre proximidad, pero no discriminan entre ambas etiquetas mediante esta prueba.

## Robustez y límites

Repetir el contraste con radios de uno y tres segmentos, con las grafías separadas añadidas, sin grupos que incluyan 002 o 040, y retirando las líneas completas Ca6–Ca8 de la muestra de Mamari. Mostrar por separado las dos caras y las otras tablillas. Las variantes son diagnósticos de sensibilidad. No escoger la más favorable. La repetición gráfica sin recitado se estudiará por otra vía en la [serie de 022](../serie022/README.md).

El desenlace se refiere a la asociación entre un testimonio oral y una serie gráfica. Un recitador que cuenta figuras puede producirla sin leer un morfema numeral. La prueba de dos y tres tampoco verifica una palabra para «uno» en Ca11.
