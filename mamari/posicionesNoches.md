# R252–R253 · Qué se puede deducir de Mauri Nui y Mutu

24 de diciembre de 2026 · [Plan](planMauriMutu.md) · [Programa](posicionesNoches.js) · [Ocho escenarios](posicionesNoches.json)

**Corregimos el alcance de [R246](contraste600.md).** Si conocemos de antemano dónde empieza el grupo VII en la lista de nombres, una sola identificación bien fundada puede separar las dos propuestas. Si ese inicio también está en discusión, hasta los cinco nombres de los crecientes pueden coincidir bajo dos repartos del ave.

![Ca8 en sentido de lectura, desde el pez hasta el comienzo del siguiente delimitador](Ca8-600.png)

[Procedencia y licencia del recorte](ave600.md) · [Línea completa](lecturaCa.md#ca8). Después del ave se cuentan los crecientes de izquierda a derecha en esta imagen. Son G14–18 en D1 y G18–22 en D2. El ave es G13 y G17 respectivamente.

## R252 · Contar desde el extremo derecho

Se examinaron los interiores y extremos de los cinco arcos en el [relieve de INSCRIBE](https://www.inscribercproject.com/RadianceScaling/viewer.php?model=mamari), con LitSphere, Lit Clay y Diffuse Clay. A la escala consultada no se reconoció un motivo accesorio que identificara una de las dos noches. Hay irregularidades de profundidad y conservación. Ninguna fuente examinada predijo una forma concreta del arco para esos nombres. No se convirtieron esas diferencias en lecturas, ni se tomaron los dos modos de iluminación por dos piezas distintas.

[Thomson](fechas1886.md) sitúa las dos noches a cinco y tres días de Oari. Sea *d* el número de noches entre la quinta luna y esa fecha de referencia, por diferencia de fechas. Si cada arco vale una noche, a Mutu le toca la posición 5 + d − 3. A Mauri Nui le toca 5 + d − 5.

| La noche de referencia llega… | Mauri Nui | Mutu |
|---|---:|---:|
| Una noche después de la quinta luna | 1 | 3 |
| Dos noches después | 2 | 4 |
| Tres noches después | 3 | 5 |

Esto no fija *d*. [Los programas escolares](intervalosEscolares.md) apoyan el intervalo de tres para ’Omutu pero llaman ’Ōhiro al hito. En las [columnas normalizadas de S1](journal.pone.0353287.s002.csv), desde Mutu hasta Ari transcurren 3, 4 y 3 puestos en RPN1, RPN2 y RPN3. Hasta Hiro hay, respectivamente, ausencia del nombre, 2 y 4 puestos. **Ninguna columna sitúa Hiro tres noches después de Mutu.** No se puede usar el dibujo escolar para llamar Hiro a una posición en esas tres listas sin cambiar el orden o la identificación.

[Valério (2024, tabla 10.1)](https://academic.oup.com/book/58672/chapter/485388496) indica la incertidumbre de la primera entrada de Englert. El archivo S1 separa Ari e Hiro en RPN3. Las cuentas anteriores se refieren exclusivamente a las celdas de S1. No se está resolviendo qué observación astronómica daba inicio al mes.

## R253 · Dos lecturas distintas dejan iguales las cinco lunas

[Horley (2011, tabla 3 y pp. 33–34)](https://doi.org/10.4000/jso.6314) contempla dos repartos. En A, VI contiene una noche sin identificar y VII comienza con Rongo. En B, VI termina en Rongo y VII empieza con Rongo Tane. [Valério (2024, fig. 10.4)](https://academic.oup.com/book/58672/chapter/485388496) discute también el segundo inicio y la incertidumbre de Tireo. Aquí cruzamos esas dos posibilidades de inicio con la decisión de contar el ave. Las filas con una noche adicional son **ensayos nuestros**.

| Primera noche de VII | Noche propia de 600 | Luna 1 | Luna 2 | Luna 3 | Luna 4 | Luna 5 |
|---|---|---|---|---|---|---|
| Rongo Tane | Ninguna | Rongo Tane | **Mauri Nui** | Kero | **Mutu** | Tireo |
| Rongo Tane | Rongo Tane | **Mauri Nui** | Kero | **Mutu** | Tireo | Siguiente |
| Rongo | Ninguna | Rongo | Rongo Tane | **Mauri Nui** | Kero | **Mutu** |
| Rongo | Rongo | Rongo Tane | **Mauri Nui** | Kero | **Mutu** | Tireo |

Se abrevia Mauri Kero como Kero. «Siguiente» no presupone un nombre. La última fila da los mismos cinco nombres que la primera. Es una equivalencia local. No implica que las dos resuelvan el resto del calendario.

Sea *s* igual a 1 si se comienza por Rongo y 0 si se comienza por Rongo Tane. Sea *b* igual a 1 si el ave consume una noche y 0 en otro caso. Sea *k* igual a 1 con Kero y 0 si se ensaya la abreviación gráfica de la guía escolar.

- La posición de Mauri Nui es 2 + s − b.
- La posición de Mutu es 3 + k + s − b.
- La diferencia es 1 + k. Informa sobre la noche intermedia. No contiene información sobre el ave.

El [programa](posicionesNoches.js) construye las secuencias por enumeración y comprueba esas igualdades. Los ocho escenarios no tienen probabilidades asignadas. Si Kero está presente, los pares **1 y 3** o **3 y 5** distinguirían un reparto en esta familia. El par **2 y 4** necesita además fijar el comienzo de VII. Sin Kero, la lectura abreviada por sí sola desplaza Mutu un puesto. La evidencia escolar no permite decidir que se deba suprimir esa noche.

## Qué falta localizar

La mejor discriminación para el par central viene del otro lado del ave. Hay que averiguar si el grupo anterior termina en Rongo o si el ave podría ocupar ese lugar, y cuántas noches cuenta VI. Aun sin una sexta noche, una marca del primer creciente y una del grupo entero siguen siendo compatibles con el cómputo. No se infiere un valor fonético.

Ejecutar `node mamari/posicionesNoches.js --verificar` desde la raíz. El programa lee los resultados de R241, R248–R249 y R251. Las observaciones del relieve y la revisión de fuentes requieren inspección humana.
