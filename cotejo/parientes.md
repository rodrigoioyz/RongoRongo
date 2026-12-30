# B423 · El mejor paralelo gráfico de 001 en la familia de *henua* es 011

29 de diciembre de 2026 · [Plan](planHenua.md) · [Programa](parientes.js) · [Pares, ventanas y controles](parientes.json)

**En dos pasajes distintos, 001 y 011 ocupan el mismo lugar con cuatro grupos vecinos idénticos, incluidas sus letras.** Ambos números aparecen también en las asociaciones de Metoro con *henua*. P y Q carecen de recitado de Metoro. La correspondencia gráfica de esas piezas es una pista independiente de la voz, aunque se usó la lista de Barthel para elegir qué contrastar.

| Posición con 001 | Posición con 011 | Lo que se conserva con letras |
|---|---|---|
| Pv3 #19 | Qv4 #4 | 445y – **001 / 011** – 030c – 030c – 002Vd |
| Pv4 #7 | Pv3 #32 | 600 – 027 – 700c – **001 / 011** – 078y.308 |

La primera comparación enfrenta dos copias. La segunda ocurre dentro de una misma pieza. Al omitir sufijos, esta última llega a cinco grupos vecinos compartidos y aparece otro emparejamiento con Hv1 #26. Este último reutiliza Pv4 #7 y no constituye un tercer caso independiente.

## Qué ocurre al buscar todos los competidores

Se examinó [la versión con letras de trece piezas](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), con 230 renglones y 8.950 grupos. Se conservan 8.077 grupos legibles. Los números de posición cuentan desde uno, incluidos los descartados. Se excluyen dudas, lagunas y 999. No se salta a otro renglón. Los grupos vecinos deben ser completos y aportar al menos uno a cada lado. Se excluyen solapamientos entre dos ventanas del mismo renglón. El centro que varía se reconoce por su número base. La comparación estricta conserva las letras de los vecinos y las uniones.

En los 298 casos de 001 simple se examinaron 503 números alternativos. Solo **011 y 006** alcanzan cuatro vecinos comunes con letras. Todas las comparaciones con 006 se reducen a una serie de Gr8. El umbral de cuatro describe los mejores casos tras buscar los resultados, sin un valor de significación asignado.

| Otro número | Marcos bilaterales con letras | Sin letras | Interpretación limitada |
|---|---:|---:|---|
| 011 | 2 | 3 | Dos pasajes distintos, uno repetido en otra copia. |
| 050 | 2 | 2 | Solo dos vecinos, 002 a ambos lados. Se reutiliza la misma posición de S. |
| 013 | 0 | 0 | La [proximidad de algunas voces](competidores.md) no va acompañada aquí de un intercambio en contexto igual. |
| 110 | 0 | 1 | Cb3 #12 y Sa6 #18. El vecino 097 cambia de variante. |
| 200 | 0 | 0 | Puede combinarse con 001 sin ocupar el mismo lugar. |

Los otros números de la lista de [Barthel](../baston/henuaTresCentros.md) tampoco dan un marco bilateral. Se hizo además la búsqueda sobre los 395 componentes 001 de compuestos, manteniendo el resto de cada grupo. Ninguno de los diez objetivos cumple la prueba. Como control, 004 sí conserva al menos cuatro vecinos en Qv8 #15 y Pv7 #15.

Una alternancia puede deberse a grafía, variación textual, función o contenido. No prueba que 011 se pronunciara igual que 001 ni permite introducir *henua* en P o Q sin otra fuente. El resultado sí separa la evidencia gráfica para 011 de la mucho más débil para 013, 110 y 200.

Verificación con `node cotejo/parientes.js DATOS --verificar`. DATOS contiene el archivo tablets.json del enlace anterior.
