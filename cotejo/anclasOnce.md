# B435 · El mismo vecino y el mismo lado para 001 y 011

29 de diciembre de 2026 · [Plan](planOnce.md) · [Programa](anclasOnce.js) · [Referencias, descartes y posiciones](anclasOnce.json)

**Solo 007 con la palabra *Rei* permite comparar los dos números por el mismo lado en las dos ediciones con el umbral principal.** Así que los dos 011 de [B426](ladosRei.md) siguen siendo los únicos casos comparables bajo esta regla. El nuevo control descarta que el procedimiento automático esté aportando una segunda familia de ejemplos independiente de la que ya conocíamos.

Se retira una pieza completa, se aprenden las correspondencias en las otras tres como en [B430](referencias.md) y se omiten 001, 011, 013, 110 y 200 como referencias y *te* y *henua* como palabras de apoyo. Se exige coincidencia del número de referencias gráficas y orales en la línea. Se compara el vecino inmediato por orden y se desechan los desacuerdos o reclamaciones dobles entre centros simples. Para compartir una comparación deben coincidir el signo de referencia, su palabra y el lado. No se exige que todos los demás componentes del vecino coincidan.

| Con umbral 0,60 | 011 con *henua* | 001 con *henua* | *henua* en el otro lado |
|---|---:|---:|---:|
| Después del grupo con 007 | 1/1, Aa8 W45 | 4/4 | 0/5 |
| Antes del grupo con 007 | 1/1, Aa2 W83 | 3/4 | 0/5 |

En Aa8 W45 y Bv11 W16 coinciden las tres últimas palabras, *ki te henua*. Cambian tanto el texto anterior como la pieza. Los dos 011 son de Tahua y ninguno corresponde a la frase aislada *te henua*. Los cuatro 001 con esa frase aislada provienen de Mamari y Keiti, [abreviadas al tomar los apuntes](../mamari/registroJaussen.md). No se puede asignar el contraste a una marca gráfica.

## Qué se perdió al exigir el mismo vecino

- D1 presenta 15 signos 011 simples. Once carecen de referencia utilizable, Ev8 recibe dos predicciones incompatibles y tres se ubican. Br7 G21 queda ante W30, con *henua*, pero no hay una comparación con 001 usando el mismo 064 y el mismo lado.
- En D2, de 14 signos 011 simples once quedan sin referencia, uno tiene conflicto y se ubican dos. Los dos son los de Tahua. El conflicto de Ev8 en ambas ediciones es W27 frente a W37. No se salva el caso eligiendo la palabra buscada.
- Con 0,70 solo queda 007 en ambos lados. Con 0,50 se añade **solo en D2** la referencia 002 y la voz 47 antes de la cual se ubica Aa3 W45. No replica en D1.

El signo 007 puede ser simple o parte de un compuesto. El lado se mide en el sentido del recitado. En el archivo de resultados la clave es signo/palabra/dirección, con 1 para después y −1 para antes. Los casos sin referencia también están guardados en el corte principal. Esta cobertura no permite generalizar a todos los 011.

Verificación desde la raíz con `node cotejo/anclasOnce.js --verificar`.
