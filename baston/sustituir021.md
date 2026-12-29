# El único intercambio de 021 dentro de un par apilado con ambos vecinos fijos

**B330–B331 · 28 de diciembre de 2026** · [Qué ocurre en el Bastón](alcance021.md) · [Código](alcance021.js) · [Resultados](alcance021.json)

## B330 · Sustituir un componente, manteniendo el tamaño del grupo

[B241](quitar021.md) acortaba el grupo. Aquí se conserva su largo, los signos de unión, todos los demás componentes y el grupo inmediato de cada lado. Se admite sustituir 021 con cualquier letra por otro número. Los tres campos deben ser legibles. El filtro literal conserva la ortografía de los dos inventarios con letras, eliminando solo ceros de relleno. Se inspeccionaron los candidatos antes de cerrar el programa. Es una búsqueda exploratoria.

De los 27 compuestos con 021 evaluables en estas condiciones, se obtienen tres comparaciones literales. Dos comparten el mismo término de comparación en Qv6. Solo una involucra un apilamiento.

| Lugares y centro en cada uno | Izquierda común | Derecha común |
|---|---|---|
| Sb7 #14 **090f:021f** y Sb7 #30 **090f:090f** | 090f | 070 |
| Pv5 #42 y Hv3 #39 **021e.010**, frente a Qv6 #35 **002a.010** | 020b.010 | 144f |

Se trata de dos entornos. En las matrices numéricas hay seis comparaciones entre 26 candidatos en D1 y cuatro entre 41 en D2. Los dos entornos subsisten. La Gran Washington aparece como Sb7 #14 y #30 en D1, y Sa7 #13 y #30 en D2, donde se invierte el orden interno de 90 y 21. Las letras de [Barthel, p. 80, Sb7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90) importan.

| En la misma línea de S | 1 | 2, arriba | 2, abajo | 3 |
|---|---|---|---|---|
| Primer pasaje | 090f | 090f | **021f** | 070 |
| Segundo pasaje | 090f | 090f | **090f** | 070 |

Los dos pasajes tienen una laguna antes de la ventana y el primero también después. No se puede extender la equivalencia. **021f ocupa el puesto de otra copia de 090f** en la transcripción. Sería compatible con una copia abreviada, una sustitución entre figuras diferentes o una lectura incompleta de una figura dañada. La [letra f](https://www.kohaumotu.org/rongorongo_org/corpus/affixes.html) indica trazos añadidos. El 021 del Bastón está arriba de 090, no lleva f y le sigue 076 en el mismo grupo. Trasladar el valor de una construcción a la otra exigiría un puente que no se ha encontrado.

## B331 · Buscar el entorno sin especificar qué figura cambia

Como control posterior, en los 14 objetos con letras se toman todos los grupos de dos componentes unidos por dos puntos, con ambos vecinos legibles. Se busca si el signo de arriba repite literalmente el campo anterior. De 74 grupos hay cinco repeticiones. En dos casos el segundo componente tiene número 21. Son los dos únicos con 21 abajo dentro de los 74.

| Lugar | Campo anterior | Apilamiento | Posterior |
|---|---|---|---|
| I12 #92 | 050 | 050:090 | 055a.076 |
| Db5 #5 | 006 | 006:700 | 622 |
| Gv8 #18 | 700x | 700x:021 | 086:091.076 |
| Sb7 #14 | 090f | 090f:021f | 070 |
| Sb7 #30 | 090f | 090f:090f | 070 |

Al tapar el componente inferior, solo Sb7 tiene dos respuestas diferentes con ambos vecinos fijos. El caso de [Gv8, p. 59](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=69), merece cautela. Barthel encierra en paréntesis los dos grupos de 700x. D1 conserva valores negativos para los signos invertidos, excluidos del recuento numérico automático. D2 reúne 21.700.700 en Gb8 #16. Subsiste la repetición de 700, pero cambia la frontera. El código proporciona la fila sin filtrar en `limites`. Los controles numéricos de `dobles` aceptan cualquiera de los dos órdenes porque han perdido los dos puntos.

**Pronóstico material para S.** Si la diferencia obedece a una pérdida de trazos, una toma con luz rasante podría recuperar en la parte baja del primer apilamiento el contorno que tiene la copia baja del segundo. Si ambos campos están íntegros y los contornos siguen siendo distintos, se podría conservar el intercambio gráfico. Ni siquiera ese resultado fijaría la palabra. Para localizarlo se dispone del [calco de Sb](https://commons.wikimedia.org/wiki/File:Barthel_Sb.png) y la [reproducción de Thomson](https://commons.wikimedia.org/wiki/File:Rongorongo_S-b_Great_Washington.jpg). Se trata aquí de una comparación de transcripciones, sin verificación del relieve de S.
