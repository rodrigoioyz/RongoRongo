# Los dos cierres con 087 y 607 no bastan para predecir una palabra

**B258–B259 · 28 de diciembre de 2026** · [Regla fijada antes del cálculo](seccion087.md) · [Programa](cierres087.js) · [Cierres, precedentes y alternativas](cierres087.json)

## B258 · Se puede localizar un cierre parecido, pero falla la regla del primero

[B241](quitar021.md) localizó las alternativas sin círculo. Ahora se exige además que el comienzo literal 090.076 esté seguido de dos grupos legibles sin otro comienzo, sin 076 aislado y con barra al final. Son nueve cierres del Bastón. No se atraviesan extremos del renglón para definirlos. Se recorre el orden de líneas I11 a I1 e I14 a I12 sin volver del final al inicio. Se exige un control en **otra línea**. El criterio se aplica a las cinco apariciones, sin descartar 090V en I13.

| Consulta | Seguidor observado | Siguiente línea con cierre | Primer seguidor de ese tipo en la línea | Último seguidor de ese tipo en la línea |
|---|---|---|---|---|
| I8 #76 | 607 | I7 | 280 | 607 |
| I6 #53 | 087 | I3 | 013 | 087 |
| I5 #23 | 087 | I3 | 013 | 087 |
| I4 #82 | 087 | I3 | 013 | 087 |
| I13 #11 | 021h | I12 | 530 | 530 |

El primer cierre de la siguiente línea elegible acierta **0/5**. En dirección contraria se toma el último de la línea elegible anterior y se obtienen **0/4** con una falta de cobertura. En los 55 controles simples que tienen un primer seguidor válido, se obtienen respectivamente 4/52 y 1/44. La búsqueda puede saltar líneas sin ningún cierre del tipo requerido. La expresión *último* de la tabla significa último cierre de 090.076 con dos grupos después, no último signo del renglón.

## B259 · Una opción atractiva que surgió al mirar la distribución

Si se escoge el **último** de la siguiente línea elegible en vez del primero, se aciertan cuatro de cinco y 2 de 52 controles simples. Esta elección se añadió tras ver que coincidían los dos cierres y que existían competidores. Usar cualquier cierre de otra línea da cuatro de cinco y 9 de 55 controles. No son cuatro predicciones independientes. Hay únicamente dos fuentes de las coincidencias.

| Lugar de cierre en el CSV | Secuencia anterior a la barra | Correspondencia en D2 |
|---|---|---|
| I3 #64–66 | 090.076 – 087 – 499 | Ia9 #63, mismos números y división |
| I7 #99–101 | 090.076 – 607 – 073f:490 | Ia5 #99, último campo 490.073 |

Los tres 087 dependen del único cierre de I3. La diferencia de orden de los componentes en I7 aconseja mantener la comparación en el primer seguidor. La [conciliación de barras](conciliarBarras.md) respalda los dos límites. Las cantidades se mantienen con los tres inventarios de marcas y las dos definiciones de inicio. Los datos de D2 se verificaron sobre [la matriz escrita](../experimentos/Viento_lluvia.js).

**Alcance.** El mismo par de bases puede aparecer con 021 en un tramo y sin 021 en un cierre. Esta regularidad sugiere estudiar cómo se retoma una fórmula. Falta un motivo independiente para seleccionar el último cierre entre los competidores. No se atribuye al círculo una instrucción de remisión o repetición.

Ejecutar `node baston/cierres087.js I.csv tablets.json --verificar`. El código entrega cada candidato y las coincidencias con cualquiera de los cierres de otra línea. La regla principal se conserva incluso al haber fallado.
