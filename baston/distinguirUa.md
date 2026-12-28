# En Cb4 se distinguen hakaua y ua en el mismo tramo

**B174 · 27 de diciembre de 2026** · [Criterio](contextosNoventa.md) · [Código](distinguirUa.js) · [Asignaciones y controles](distinguirUa.json)

Las dos primeras ocurrencias de 380.001 en Cb4 caen en G2 y G7. Se usaron como límites las dos primeras secuencias orales de *kiore* y *henua* en W2–3 y W8–9. Como controles interiores se mantuvieron 001 con *henua* y 007 con *rei*. En esa selección, las dos palabras a contrastar no se utilizan para fijar los límites. Se presupone orden constante y se admiten dos escenarios de omisión.

| Interior | G3 | G4 | G5 | G6 |
|---|---|---|---|---|
| [Glifos](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=10) | 090 | 001 | 007 | 053 |
| [Voz de Metoro](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) | W4 *te hakaua* | W5 *te henua* | W6 *te rei* | W7 *te ua* |

La asignación completa es única. Al omitir un grupo y un segmento quedan otras dos posibilidades. Se pierde G3 y W4 o se pierde G6 y W7. Ninguna permite convertir 090 en el signo alineado con *te ua* en este pasaje. No se presupone que la semejanza ortográfica represente parentesco morfológico. Se trata de un contraste dentro de la misma fuente oral.

## Qué dice la nota sobre el bastón de dos caras

En [Er4, Barthel, p. 196](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28), después de W38, una nota francesa identifica el *oua* como un bastón con doble figura y remite a la p. 77, n.º 2. No se pudo comprobar qué dibujo concreto designa esa remisión. **Antes de la nota ya figuran dos menciones de ua**, W17 y W28. Er4 contiene 053.009 y también 090. La ubicación propuesta para W28 frente a 090 en B171 requiere admitir una repetición parcial. No puede atribuirse la nota inequívocamente a G21 de D1.

En [Ev8, p. 199](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31) hay otra referencia a una imagen del *oua* sin número de página legible en la transcripción. Esta línea carece de 090 en las dos matrices. El manuscrito recitado y las notas del registro son fuentes relacionadas. El [ejemplar 74300 de Auckland Museum](https://www.aucklandmuseum.com/collection/object/74300) sí documenta de forma independiente un objeto de Rapa Nui con dos caras. [Te Papa](https://collections.tepapa.govt.nz/object/180647) conserva otro *ua*. Estos objetos confirman un referente material posible. No dan una lectura señalada de 090.

## Revisión de los términos de acción

Se revisaron las líneas que contienen el número 090, incluidas las composiciones, en al menos una edición. En la proyección de O son Aa2, Ab5, Ab6, Aa8, Cb4, Er4 y Ev7. Para las formas léxicas se cotejó la [edición de las lecturas, Barthel, pp. 169–225](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf). La tabla recoge los códigos que se pudieron identificar y verificar en texto, no una lematización general.

* [Ab5, p. 184](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=16) presenta *tupu* en W84, después de W82. En [Ev7, p. 199](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31) las tres apariciones de *tupu* se refieren a *rakau*. El uso de *tupu* para el embarazo en el relato de Nga-ara no basta para asignar esa acepción en las tablillas.
* [Aa8, p. 190](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=22) contiene *hanau* en W50 y W96. El recitado no permite adjudicarlo al 090 simple solo porque aparezca en la misma línea. No se encontró en las líneas revisadas una frase que sitúe *poreko* frente al compuesto 090.076. Las matrices orales no presentan ese compuesto completo.

### Qué se comprobará en Aa8

El único 090 simple de Aa8 está entre 001 y 665. Dos puestos después tiene 095. En el recitado, W91 menciona *henua*, W92 incluye *akau ua*, W94 y W95 mencionan *nuku* y W96 contiene *hanau*. Probar todas las posiciones de la línea exigiendo el mismo desplazamiento para 001 con *henua* y 095 con *nuku*, sin puntuar el lugar intermedio que ocupa 090. Identificar además las opciones si se admite un desfase de un lugar entre las anclas. Conservar 090.061 aparte. Comprobar si un 090 simple podría alinearse con cualquiera de las dos menciones de *hanau* sin romper esos controles.

`node baston/distinguirUa.js I.csv --verificar`
