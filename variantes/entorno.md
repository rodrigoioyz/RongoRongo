# B643 · Los contornos distinguen 022f, sus vecinos no lo anticipan en otras familias

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

En Mamari hay una sola pareja consecutiva mixta 022/022f entre los XML aptos de A–F. Es **Cb12-029 = 022f y Cb12-030 = 022**. Al aprender en Tahua, Aruku Kurenga o Keiti y cambiar de dibujante, las seis comparaciones ordenan los dos contornos como indica el catálogo. Es un único lugar visto seis veces. Confirma una diferencia entre representaciones en la misma línea. No decide si son dos palabras ni cuál es su lectura.

La pregunta [registrada en B641](planEntorno.md) sobre el contexto tuvo un resultado diferente. En A–E se entrenó con 97 lugares que tienen ambos vecinos, de los cuales 29 llevan f. Entre los 67 externos hay 26 con f. La AUC al promediar las seis familias con contraste es **0,4488**, con 3.365 de 4.999 permutaciones iguales o mejores (cola 0,6732). Al conservar solo grupos centrales simples da 0,5638, cola 0,3634. Al quitar las dos familias de copias, 0,4125. En S llega a 0,9 y en R cae a cero sobre apenas cinco lugares. La predicción de entorno no se generaliza. La falta de señal con dos vecinos tampoco prueba que la elección sea libre.

## Los cinco diagnósticos secundarios

| Contraste | Familias con ambas formas | AUC | Cola sin ajustar | Con grupos simples |
|---|---:|---:|---:|---:|
| 001 / 001t | 4 | 0,8224 | 0,0026 | 0,8632 |
| 063 / 063y | 0 | — | — | — |
| 306 / 306s | 3 | 0,7333 | 0,0026 | 0,6250 en dos familias |
| 380 / 380y | 2 | 0,7500 | 0,3244 | — |
| 700 / 700x | 3 | 0,2250 | 0,9196 | — |

001t y 306s justifican investigar qué rasgo de la escritura anticipa las etiquetas. Son resultados exploratorios, no objetivos primarios añadidos después de ver la prueba. En 001t hubo seis positivos de entrenamiento y diez externos. G y K comparten 470 – 001t – 430 y apenas aportan un positivo cada una. En 306s la selección de grupos simples cambia mucho la cobertura. La t indica posición en el catálogo y puede deberse a la disposición gráfica.

Cada sitio usa los números exteriores a su grupo, sin cruzar un campo vacío o incierto. La puntuación no recibe el número de componentes del grupo central. Para aplicar el estimador de B621, las etiquetas del bloque de evaluación se reemplazan en memoria por una alternancia ficticia que se resta por completo al excluir el bloque. Los valores reales se devuelven únicamente al evaluar. Las permutaciones mantienen fijas las puntuaciones de entrenamiento.

[Programa de entorno](entorno.cjs) · [Resultados](entorno.json) · [Sitios reservados](entorno.tsv) · [Programa de parejas mixtas](mixtas.cjs) · [Los seis márgenes de Cb12](mixtas.json) · [Fotografía de la línea](../mamari/Cb12.png). La imagen disponible no basta aquí para certificar cada incisión.
