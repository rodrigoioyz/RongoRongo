# El conflicto de 071, 090 y 600 resiste el cotejo de dos ediciones

**B149 · 27 de diciembre de 2026** · [Definición del conflicto](clasesYZ.md) · [Programa](cotejoClases.js) · [Direcciones de los 218 tríos](cotejoClases.json)

Se buscaron en cada línea homóloga de D1 y D2 las cifras de los tres grupos completos de I.csv y después el inicio siguiente. Se mantuvo el orden de los componentes, sin unir grupos. Se admitió un [0] intermedio exclusivamente cuando coinciden la barra del CSV y la del impreso. Se exige una posición única en cada edición para el tramo evaluado. Se emplea la correspondencia de líneas del [estudio inicial](Informe_Baston_Y.md). Las letras se conservan en la clasificación con I.csv, pero las matrices solo permiten controlar los números y la división en grupos.

| Selección | Tríos | Mínimo de excepciones al mantener las letras de I.csv | Mínimo por números | Triángulos literales en tres líneas |
|---|---:|---:|---:|---:|
| Antes del cotejo | 218 | 9 | 14 | 4 |
| Tres grupos únicos en la línea correspondiente de ambas ediciones | 195 | 7 | 12 | 2 |
| Tres grupos e inicio siguiente únicos en ambas | 168 | 4 | 9 | 1 |

## Prueba mínima que se puede localizar en las dos matrices

| I.csv | X.076 | Y | Z | Sigue | D1 | D2 |
|---|---|---|---|---|---|---|
| I12#13 | 440.076 | 071 | 090 | 047.076 | Ia12#13 | Ia14#13 |
| I10#13 | 005.076 | 600 | 090 | 700.076 | Ia10#13 | Ia2#13 |
| I14#74 | 090.076 | 071 | 600 | 053.076 | Ia14#74 | Ia12#74 |

Si 090 nombra a un individuo en las primeras dos entradas, 071 y 600 tendrían que ser designaciones. Entonces en la tercera habría dos designaciones. Si 090 fuese una designación, la tercera tendría dos nombres. El argumento requiere que cada código tenga una clase constante y cada par exactamente una figura de cada clase. **No obliga a interpretar la tercera pareja como dos individuos.** También se puede cambiar de tipo de expresión.

I2#73 e I1#70 pueden sustituir a I14#74 como testigos del tercer lado. No son tres conflictos independientes, pues reutilizan los otros dos lados. El otro triángulo que persiste en la selección de 168 reúne 011, 020.010 y 090, pero exige reutilizar la línea I14. En el ejemplo de la tabla no hay una barra compartida que confirme cada límite, solo concordancia de los grupos y el siguiente inicio. En la selección exclusiva de barras el cálculo de B147 no exige excepciones.

Este control descarta que los tres lados del primer conflicto dependan exclusivamente de cómo una de las dos matrices agrupa esos signos. No sustituye el examen del grabado ni establece identidad paleográfica de cada variante.

`node baston/cotejoClases.js I.csv --verificar`
