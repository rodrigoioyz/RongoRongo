# B430 · Elegir las referencias sin consultar la tablilla evaluada

29 de diciembre de 2026 · [Criterios fijados en B429](planReferencia.md) · [Programa](referencias.js) · [Todas las correspondencias y fallos](referencias.json)

**El vínculo de 001 con *henua* se mantiene, con una precisión menor que en los dos marcos elegidos a mano.** El método automático sitúa la palabra en 23 de 38 posiciones de D1 y en 25 de 41 de D2. Solo nueve en cada edición contienen la frase exacta *te henua*. Todos los casos de frase exacta corresponden a C y E.

## Evaluación en la tablilla que se dejó fuera

Se retiró por turno la tablilla completa al elegir las referencias. El cálculo usa los recuentos por línea en las otras tres tablillas. No admite los signos consultados como referencia ni los términos *te* y *henua* como palabras de referencia. Para cada relación aceptada se exige la misma cantidad de grupos y segmentos de referencia en la línea de prueba. Se emparejan por orden. Se compara el vecino en la dirección de 001 con el del otro lado. Es una prueba de alineación dado el recitado, no una traducción de una inscripción sin voz.

| Tablilla reservada | 001 simples D1 / D2 | Segmentos que se pudieron ubicar | Contienen *henua* | Son solo *te henua* | Contienen *henua* del lado opuesto |
|---|---:|---:|---:|---:|---:|
| B, Aruku Kurenga | 25 / 27 | 6 / 7 | 4 / 5 | 0 / 0 | 0 / 0 |
| A, Tahua | 45 / 43 | 18 / 20 | 8 / 8 | 0 / 0 | 1 / 1 |
| C, Mamari | 32 / 31 | 7 / 8 | 6 / 7 | 5 / 5 | 1 / 2 |
| E, Keiti | 29 / 29 | 7 / 6 | 5 / 5 | 4 / 4 | 2,5 / 0,5 |
| **Total** | **131 / 130** | **38 / 41** | **23 / 25** | **9 / 9** | **4,5 / 3,5** |

Cuando dos referencias coinciden en la predicción se promedian sus posiciones opuestas distintas, lo que explica las fracciones. El resultado es favorable al lado previsto en las cuatro piezas. La cobertura es 29 % y 32 %. Las posiciones restantes no prueban ausencia de *henua*. En D1 faltan referencias válidas en 90 puestos y se apartan tres conflictos. En D2 son 88 puestos y un conflicto. Ejemplo de fallo sistemático, en Ab1 las seis predicciones mediante 009 no recuperan *henua*.

## Sensibilidad de la selección

| Umbral | Con *henua* en D1 | Lado opuesto D1 | Con *henua* en D2 | Lado opuesto D2 |
|---|---:|---:|---:|---:|
| 0,50 | 23/39 | 5,5 | 24/40 | 4,5 |
| **0,60, principal** | **23/38** | **4,5** | **25/41** | **3,5** |
| 0,70 | 17/28 | 1 | 16/29 | 0 |

**Comprobación adicional tras la principal.** Al retirar también las referencias 002, 007 y 380, ya estudiadas por separado, quedan 12/25 y 14/29 frente a 1,5 y 2,5 del lado opuesto. Solo una expresión exacta en cada matriz. El vínculo léxico no se agota en los ejemplos que motivaron la prueba.

## Los otros signos

- Para 200 se ubican 10 de 60 grupos en D1 y 11 de 60 en D2, contando compuestos. Ninguno de los previstos contiene *henua*. Ambas ediciones comparten la mayor parte de los casos. No se puede excluir por ese solo resultado una asociación en otros contextos.
- Para 013 y 110 no queda ninguna predicción admisible en los tres umbrales. Es falta de cobertura. Se debe volver a los [casos de competencia](competidores.md) y al [marco gráfico de 110](serieNueva.md).
- La medida de 001 exige un grupo simple. Para los otros números se admiten también compuestos por su escasez. No son poblaciones idénticas.

Aunque se reservó la pieza para elegir las parejas, el corpus ya se había inspeccionado al diseñar el método. Los modelos comparten entrenamiento y un mismo recitador. La prueba apoya una asociación de Metoro. No decide si un escriba anterior pronunciaba esa palabra.

Verificar con `node cotejo/referencias.js --verificar`. En los resultados el identificador oral 200 de una de las referencias y el número gráfico 200 pertenecen a inventarios diferentes.
