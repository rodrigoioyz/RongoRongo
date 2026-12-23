# R069 · La alternativa encontrada para 309 es 464

[Protocolo](protocoloFiguras.md) · [Programa](figuras.js) · [Resultados](figuras.json) · [Fuentes](../docs/BIBLIOGRAFIA.md)

**Ninguno de los tres signos sustituye a otro de la terna con cuatro vecinos idénticos fuera de la línea que contiene 592.** El único centro alternativo legible en estas ventanas es un número que no figuraba entre las opciones iniciales. En Hv7 se lee `003 180 309 006 003` y en Pv8 se lee `003 180 464 006 003`. La pareja aparece en las dos transcripciones. El resultado de 464 es exploratorio y procede de versiones relacionadas.

## Qué se pudo poner a prueba

Datos de Prueba_anatomia.js, normalizados como en R025. Cada celda de las tres últimas columnas indica apariciones utilizables con dos vecinos a cada lado sobre apariciones totales, incluidas las que quedan en extremos o junto a signos inciertos.

| Matriz | Exclusión | Líneas | 209 | 309 | 349 |
|---|---|---:|---:|---:|---:|
| D1 | Líneas Hr2, Pr2, Qr2 | 241 | 22/27 | 3/5 | 0/0 |
| D2 | Líneas Ha2, Pa2, Qa2 | 335 | 23/27 | 5/5 | 0/0 |
| D1 | Tablillas H, P, Q | 180 | 6/7 | 2/2 | 0/0 |
| D2 | Tablillas H, P, Q | 274 | 6/8 | 2/2 | 0/0 |

El cero de 349 indica falta de ocasiones. Su única aparición en Pr2 ya constaba en [R025](../informes/Anatomia_Rongorongo.html). La asociación de 309 y 055 en R y S también estaba documentada. No se cuentan como descubrimientos nuevos.

## Control de sensibilidad

Con las tres líneas iniciales excluidas aparecen dos marcos repetidos con el mismo código central, siempre 209. En `004 064 _ 081 050` coinciden H, P y Q en D1 y solo P y Q en D2. En `060 450 _ 030 290` coinciden H y P en ambas, aunque cambia un límite de grupo. Esto demuestra que el método puede detectar una repetición textual en la muestra considerada.

Al reducir el requisito a un vecino por lado, quedan 25 y 4 casos de 209 y 309 en D1, y 26 y 5 en D2. Tampoco aparece sustitución entre ambos. Al retirar H, P y Q completas no queda siquiera un marco repetido por dos apariciones de la terna en ninguno de los dos radios. La escasez limita la inferencia.

**Precisión bibliográfica sobre R068.** El mínimo de dos signos a cada lado ya fue propuesto explícitamente por Davletshin (2017, p. 70). El proyecto adopta ese criterio sobre componentes numéricos y añade los controles de límites, exclusiones y dos marcos distintos. Las dos posiciones en una ligadura no necesariamente son dos signos lingüísticos.

## Contraste R070

Tras observar el caso 309/464, medir sin saltos la extensión máxima de coincidencia consecutiva a cada lado del centro. Registrar la razón de parada, con 0, 999 y fin de línea como límites sin inferir discrepancia. Repetir la medida exigiendo grupos enteros idénticos. Conservar todos los casos de 464 y comprobar si hay otra oportunidad de alternancia con 309, incluso entre líneas de H y P, y si el mismo 464 se conserva en otro entorno paralelo. Usar el radio de dos componentes de R068 para decidir cuándo hay una segunda oportunidad, sin contar los dos inventarios como replicaciones. Comparar los dibujos del pasaje y del control sin alterar los datos.
