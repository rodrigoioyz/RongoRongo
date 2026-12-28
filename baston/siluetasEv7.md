# ¿Se parecen más los cuatro 092 de te takaure?

**B217–B218 · 28 de diciembre de 2026** · [Ventanas fijadas antes del cálculo](planSiluetas.md) · [Medición](medirEv7.ps1) · [Datos por celda](medidasEv7.json) · [Cálculo](siluetasEv7.js) · [70 agrupaciones y controles](siluetasEv7.json)

## B217 · Resultado principal

En la fotografía histórica de Keiti con relleno blanco, la agrupación de los cuatro 092 de *te takaure* tiene la **mayor diferencia entre semejanza interna y semejanza con los otros cuatro 092** de las 70 agrupaciones posibles. Los puestos se fijaron por el [espaciado del recitado](copiasEv7.md) antes de calcular semejanzas. Tanto las figuras como la asociación propuesta ya eran conocidas al elegir las ventanas. El contraste es exploratorio.

| Medida, rejilla de 8 × 14, umbral 130 | Resultado |
|---|---:|
| Semejanza media interna de G9, 21, 25 y 27 | 0,6884 |
| Semejanza media con los otros cuatro 092 | 0,6057 |
| Diferencia | +0,08265 |
| Segundo mejor conjunto, G9, 11, 13 y 27 | +0,08158 |
| Aciertos al dar a cada 092 la clase de su vecino visual más parecido | 5 de 8 |
| Correlación entre semejanza y distancia horizontal de los inicios de ventana, 28 pares | +0,115 |

Los dos conjuntos superiores se separan por apenas **0,00108**. La clasificación pregunta únicamente *takaure* frente al resto. Los aciertos individuales fueron G9, G13, G19, G25 y G27. Fallaron G11, G21 y G23. G21 y G23 son vecinos mutuos pese a las distintas voces atribuidas. En la comparación adicional, el 092 más próximo a 090f, G10, es G13 (*koka*) en la medición principal. No se usa este dato para traducir 090f.

## B218 · Qué queda al cambiar la medición

Puesto del conjunto oral entre 70 elecciones, uno es el mayor contraste. La fracción entre paréntesis es el número de aciertos por vecino más próximo.

| Ventana | Umbral 100 | Umbral 130 | Umbral 160 |
|---|---:|---:|---:|
| Original | 1 (4/8) | 1 (5/8) | 5 (5/8) |
| Reducida un píxel por lado | 1 (6/8) | 1 (6/8) | 3 (6/8) |
| Ampliada un píxel por lado | 7 (6/8) | 4 (7/8) | 2 (7/8) |

En los nueve tratamientos, G9 y G27, los extremos de la serie, son mutuamente los más parecidos. La diferencia principal sigue positiva al quitar cada ejemplo de uno en uno. Cae a +0,043 al quitar G27. En el control posterior de retirar **juntos** G9 y G27 cambia a −0,008 y la pareja restante queda sexta entre quince. Los otros dos *takaure* no forman por sí solos un grupo visual especialmente cercano.

**Lectura prudente.** La apariencia puede haber guiado parte del vocabulario, especialmente en la pareja extrema. El resultado es compatible también con variantes de un mismo signo o con una recitación aprendida. Se ha medido una reproducción realzada en la que G19 y G21 están afectados por una mancha. Faltan observaciones independientes y la diferencia entre los primeros puestos es pequeña. No se interpreta 1/70 como probabilidad de error histórico. La selección manual, la posición de las figuras y su relación con una misma fórmula no son aleatorias.

### Reproducción

Desde la raíz, `node baston/siluetasEv7.js --verificar` compara resultados a partir de los conteos de píxeles por celda, incluidas todas las agrupaciones principales. La entrada contiene cantidades, sin color ni orden de los píxeles dentro de cada celda. Para rehacerlas desde la copia de 1000 × 358 de [B216](planSiluetas.md) en Windows, ejecutar `pwsh -File baston/medirEv7.ps1 -Foto keur.jpg`. El resultado incluye la huella del insumo. Una miniatura redimensionada desde el original o con compresión diferente puede cambiar los valores y no corresponde imponerle la huella de esta versión. Las claves a, b y c de la entrada indican los umbrales 100, 130 y 160. Las nueve condiciones miden las mismas figuras.

**Próximo control.** Usar los mismos ocho puestos del calco de Barthel, con las ventanas ajustadas al contorno dibujado y la misma retícula. Invertir la luminosidad porque los trazos son oscuros. Conservar los nueve contrastes, la prueba de los extremos y los dos vecinos mutuos. El dibujo de la misma pieza no es una segunda inscripción.
