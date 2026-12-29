# B583 · Se conserva la diferencia entre 099 y 522 al copiar un pasaje

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

[Programa](entornos522.js) · [Resultados](entornos522.json) · Ejecutar `node cotejo/entornos522.js --verificar`

**Hr7 y Pr7 conservan primero 099 y luego 522 en los mismos lugares.** Entre ambas figuras permanecen 011, 007, 004 y 600. Al admitir letras, la segunda figura es 522y en H y 522b en P. Qr7 conserva la secuencia intermedia y lleva 522c, pero su 099 está marcado como dudoso en [el registro detallado](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Este tercer caso se trata como parcial.

| Objeto y grupos, registro con letras | Inicio | Entre los dos | Final |
|---|---|---|---|
| Hr7 G38–43 | 099 | 011, 007, 004, 600 | 522y |
| Pr7 G8–13 | 099 | 011, 007, 004, 600a | 522b |
| Qr7 G23–28 | 099? | 011, 007, 004b, 600 | 522c |

El tramo numérico de H y P coincide en doce componentes incluidas ambas figuras y sus vecinos. Hay motivos para **conservar los dos códigos en la transcripción** aunque Metoro pronuncie el mismo título junto a ambos en otras piezas. Puede haber una distinción gráfica estable, un contraste que depende de la posición o una diferencia lingüística que su recitación no conserva. Es una familia de textos paralelos sin voz. No permite leer los nombres de dos personas ni adjudicarles parentesco.

## Diferencias que sí tolera el entorno

- En Gr7 G6 y Kv4 G10, el tramo numérico de 15 componentes conserva ocho anteriores y seis posteriores. Se pasa de 522f y 050f a 522 y 050. También cambia la agrupación. No se debe adjudicar un rango a la letra f antes de explicar la simplificación que afecta a la figura vecina.
- Con 004 antes y 700, 600 y 059 después, la posición de 522 está ocupada por 522y en Bv12 y Hv12, 522fy en Ev6 y 522 en Gr2 y Ra5. La repetición genera diez comparaciones por pares, no diez pasajes independientes.
- En Gr6 y Kv2 se mantiene 522 en un lugar de una lista. Al contrastar con otras entradas de las mismas dos tablas aparecen 597, 315, 316, 400 o 633. Los ocho cruces diferentes de D1 parten de esas dos posiciones de 522 y de la repetición de 001, 003 y 380. No equivalen a ocho sustituciones en el mismo enunciado.

## Búsqueda y límites

Se ocultó cada componente numérico 099 o 522. Se buscaron pasajes de otra pieza con al menos un vecino inmediato idéntico a cada lado y cuatro o más componentes idénticos en total fuera del hueco. Se interrumpe ante cero, 999, discrepancia o final de línea. La comparación admite cambios de letra y de unión. Los rótulos con dudas no se convierten en números en el registro detallado. Las otras dos matrices aplican sus propias decisiones editoriales.

| Datos | Pares con 522, iguales / total | Pares con 099, iguales / total | Intercambios 099 y 522 |
|---|---:|---:|---:|
| Con letras | 16/24 | 2/3 | 0 |
| D1 | 16/24 | 2/3 | 0 |
| D2 | 16/25 | 5/6 | 0 |

La diferencia adicional de D2 está en Pb3 y Qb3. En la nomenclatura del registro detallado es Pv3 con 522 y Qv3 con 685a?. El [impreso de Barthel, pp. 62–66](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=20) lee 522 en Qv3. En las tres series 099 tiene también un contraste 099c frente a 093 en Pv4 y Hv2 según los rótulos detallados. Estas discrepancias hacen imprudente ignorar la forma de la cabeza. Las ventanas están correlacionadas y son escasas para 099. Un recuento sin intercambio **no demuestra** que nunca fueran intercambiables.
