# ¿Permite el centro anticipar qué base reaparece?

**B18 · 26 de diciembre de 2026** · [Prueba fijada en B16](anterior076.md#por-qué-mirar-un-grupo-más) · [Código](regreso076.js) · [Ventanas](regreso076.json)

**El centro no basta.** Se apartaron I4 e I12 completas. En los demás renglones, después de dos inicios consecutivos A.076 y B.076 distintos, se predijo A o A.076 dos grupos después de B.076. Los dos grupos posteriores debían ser legibles, sin 076 aislado, y el primero no podía ser otro inicio. Se usaron los cortes de B13. Se permitía que el inicio A.076 tuviera varios componentes antes de 076, pero se exigió recuperar la base entera.

| Primer grupo después de B.076 | Ventanas D1 / D2 | Aparece A | Aparece A.076 |
|---|---:|---:|---:|
| Empieza por 530–539 | 20 / 18 | 0 / 0 | 0 / 0 |
| De las anteriores, 530 suelto | 6 / 6 | 0 / 0 | 0 / 0 |
| Fuera de la familia | 163 / 159 | 3 / 2 | 2 / 1 |

En **I3**, desde 023.076 y 430.076, la predicción sería 023 o 023.076 después del segundo D530. Aparece **298**. En **T8**, desde 430.076 y V023.076, la predicción sería 430 o 430.076 después del segundo 530. Aparece **079**. Ambos son fallos. En este último contraste la terminación que se evalúa es la del segundo 530 de T8. El **020** del primero no queda cubierto por esa ventana.

### Casos positivos del control fuera de 530–539

| Línea del Bastón | A | B | Grupo intermedio | Resultado | Ediciones |
|---|---|---|---|---|---|
| I10 | 700 | 200 | 420 | 700.076 | Ambas |
| I8 | 090 | 600 | 161 | 090.076 | D1 |
| I2 | 090 | 606 | 600 | 090 | Ambas |
| I14 | 090 | 073.006 | 011 | 090 | D1 |
| I13 | 670 | 700 | 071 | 670 | Ambas |

Los números de la tabla son los de las matrices. Las diferencias de segmentación y los calificadores editoriales importan, por ejemplo el 161 de I8 en [B13](vuelta726.md). Tampoco se interpreta el cero como prueba de que los miembros de la familia excluyan el retorno. La muestra es pequeña y los dos ejemplos que motivaron la conjetura se apartaron. Se descarta usar el centro por sí solo para reconstruir un signo perdido.

Ejecutar `node baston/regreso076.js --verificar`. Los campos A y B del archivo JSON ya están desprovistos del último 076.
