# La serie de 022

24 de diciembre de 2026 · [Inicio](../README.md) · [Bitácora](../iteraciones/README.md) · [Mamari línea por línea](../mamari/README.md#mamari-línea-por-línea)

**P y Tahua coinciden en los últimos cinco intervalos del tramo comparable.** Los cuatro primeros difieren. En el recitado de Tahua, siete menciones de *tapamea* son insuficientes para leer así cada una de las diez marcas. Se puede reconstruir parte del orden de la enumeración sin asignar todavía un nombre a cada elemento.

## Cómo leer los resultados

| Pregunta | Respuesta | Evidencia |
|---|---|---|
| ¿Cómo se definió el ensayo? | Separar los cortes gráficos, el orden de los componentes y la repetición de palabras. | [R198 · Protocolo y corpus](plan.md) |
| ¿Hay ocho elementos? | Diez marcas delimitan nueve intervalos. El noveno contiene 553. Interpretarlo como cierre de ocho elementos sigue siendo una hipótesis. | [R199 · Tabla de los nueve intervalos](intervalos.md) |
| ¿Son iguales 551 y 008 con 061? | Ante 200 ocupan posiciones comparables. Ante 013 hay un paralelo con 081 y 061. Falta un contexto independiente. | [R200 · Dibujos y ediciones](formas.md) |
| ¿Cuántos textos se analizaron? | Se conservaron las 95 páginas. Dos reproducen el mismo relato de 72 filas. El control usa 94 tablas distintas. | [R201 · Auditoría y 24 condiciones](corpus.md) |
| ¿Una fórmula repetida indica cuántos nombres hay? | Una lista que anuncia ocho grupos tiene solo cinco descripciones con idéntico comienzo. | [R202 · Cuatro pasajes y un control](ejemplos.md) |
| ¿Qué dice Metoro? | En Aa1 se pueden alcanzar nueve o diez coincidencias añadiendo *hokohuki* según dónde se corte. La regla ampliada no mejora ninguna de las nueve líneas de control. | [R203 · La comparación con Mamari](voz022.md) |

## Controles posteriores

- [R207 · Mamari y Keiti](pares022.md) distingue los pares de 022 sin sufijo de los 022f de Tahua. Se puede repetir con `node serie022/pares022.js`.
- [R208 · Los dos extremos](limites022.md) encuentra el pasaje sin buscar 554 ni 553. Se puede repetir con `node serie022/limites022.js`.
- [R209 · Las catorce apariciones de 551](variantes551.md) coteja las láminas de Barthel y comprueba cuánto cambia el resultado al preservar las letras de los vecinos. Se puede repetir con `node serie022/variantes551.js`.
- [R213 · Doce listas y dos codificaciones](listasExactas.md) incluye los diez taros y compara todas las permutaciones en ambos sentidos. Ejecutar `node serie022/permutacionExacta.js`.
- [R219 · Las plantas de H](plantasH.md) ubica los dos pasajes en las dos caras. [R220 · El numeral común](formulaTaros.md) prueba qué cambia al repetir la misma palabra antes de los diez nombres de taros. Ejecutar `node serie022/plantasH.js`.

## Para repetir el análisis

Desde la raíz del repositorio, con Node.js y sin instalar paquetes adicionales.

- `node serie022/graficos.js` muestra posiciones e intervalos de ambas matrices.
- `node serie022/voz022.js` contrasta texto gráfico y oral sin suponer una alineación palabra a palabra.
- `node serie022/listas.js` prueba el método de detección. Para recalcular los [resultados de corpus](listas.json) se añade como argumento la ruta a la copia privada del CSV identificada en R198.
- `node verificar.js` comprueba la integración del registro. El CSV y las traducciones del corpus no se incluyen en el repositorio.

## Qué resolvería la siguiente comparación

Para estudiar la identidad de 551 hacen falta imágenes del recto de P, H y Q con detalle suficiente en las líneas 3 y 5 y el comienzo de Hr6. Conviene clasificar a ciegas la unión del apéndice curvo con el cuerpo y la orientación de las proyecciones inferiores, antes de saber si sigue 003, 013 o 200. Para 022f hay que contrastar el límite del recitado de Aa1 con el manuscrito. Usar W54 solo porque completa diez sería ajustar la voz al resultado buscado.
