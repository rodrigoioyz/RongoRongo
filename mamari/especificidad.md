# R054 · Tres asociaciones fuera de Mamari

[Predicción fijada en R053](pares.md) · [Programa](especificidad.js) · [Pares por línea](especificidad.json)

**Las tres palabras previstas superan a sus dos alternativas** en las dos ediciones. Se excluyó la tablilla C completa. En las 55 líneas de A, B y E cada signo y cada segmento oral se pueden usar una sola vez dentro de cada comparación. La celda de 670 y *moe* procede de R053. Los grupos son las unidades de la edición, incluidos los compuestos.

| Signo | Palabra prevista | Grupos | Pares D1 | Media del control D1 | Pares D2 | Media del control D2 |
|---|---|---:|---:|---:|---:|---:|
| 670 | *moe*, reposo o sueño | 38 | 16 | 7,15 | 15 | 7,32 |
| 008 | *ahi*, fuego | 57 | 16 | 6,27 | 16 | 6,29 |
| 711 | *ika*, pez | 20 | 16 | 7,69 | 16 | 7,58 |

## La comparación con las otras palabras

Cada celda indica pares observados menos pares esperados en D1 y D2, en ese orden. Los decimales reflejan medias sobre desplazamientos circulares. Los números de una fila se comparan entre sí. El número de grupos difiere entre filas.

| Signo | *moe* | *ahi* | *ika* |
|---|---:|---:|---:|
| 670 | **+8,85 / +7,68** | −0,84 / −0,84 | −0,32 / +0,58 |
| 008 | −4,24 / −3,91 | **+9,73 / +9,71** | −2,82 / −2,83 |
| 711 | −0,49 / −1,48 | −0,28 / −0,25 | **+8,31 / +8,42** |

La pareja 711 e *ika* tiene la mayor cobertura observada, 16 de 20 grupos. Para 008 y *ahi* quedan 41 de 57 grupos sin coincidencia. En sentido inverso, R049 encontró menciones de *ika* en tres pasajes de Tahua sin 711. No se puede sustituir cada palabra por un número y viceversa.

## Consecuencia para Ca7

En los tres cierres **670 · 008 · 078 · 711**, el orden de las asociaciones con la voz permite proponer **reposo · fuego · [sin asignar] · pez**. Son posibles evocaciones del recitador. No se deduce una oración, una orden de pescar ni un significado fijo del conjunto. La forma íntegra del cierre no reaparece en la muestra de contraste. Las otras piezas permiten probar asociaciones locales, no la sintaxis del cierre.

Barthel (1958, pp. 206–207) y Valério (2024, tabla 10.2) documentaron asociaciones del repertorio de Metoro. La comparación conjunta cuantifica su especificidad relativa entre tres palabras, con otra tablilla excluida, dos ediciones emparentadas y una sola voz. El control conserva la cantidad de menciones por línea. No mide el efecto de todas las demás palabras del vocabulario ni la influencia de los signos vecinos.

Ejecutar `node mamari/especificidad.js`. El programa importa el emparejamiento de [R053](pares.js) y reutiliza su [resultado](pares.json).

## Predicción para R055

La posición vacía es 078. En Ca7 *rima* cambia de segmento o falta. Para averiguar si puede explicar 078 fuera de ese contexto, conservar A, B y E, la asignación uno a uno y el control anterior. La regla exige al menos cinco grupos con 078 repartidos entre dos tablillas. La ventaja de *rima* sobre su control debe ser positiva y mayor que las de *moe*, *ahi* e *ika* para 078 en ambas ediciones. Además debe conservar una ventaja positiva al excluir los grupos con 078 unidos a cualquiera de 670, 008 o 711, sin quitar esos grupos del cálculo de la longitud de línea. Se exige el mismo mínimo de cobertura en esta segunda prueba. Un fallo deja la posición sin asignar.
